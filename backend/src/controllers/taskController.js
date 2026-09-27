const prisma = require("../lib/prisma");
const {createActivity,} = require("../services/activityService");
const {createNotification,} = require("../services/notificationService");

const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      projectId,
      assignedToId,
      dueDate,
    } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({
        message: "Title and projectId are required",
      });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority,
        projectId,
        assignedToId,
        dueDate: dueDate
          ? new Date(dueDate)
          : null,
      },
    });

    if (
      assignedToId &&
      assignedToId !== req.user.userId
    ) {
      await createNotification(
        assignedToId,
        "New Task Assigned",
        `${req.user.name || "A team member"} assigned you "${title}".`,
        "TASK_ASSIGNED"
      );
      const io = req.app.get("io");
      if (io) {
        io.to(`user_${assignedToId}`).emit("notification", {
          title: "New Task Assigned",
          message: `${req.user.name || "A team member"} assigned you "${title}".`,
        });
      }
    }

    await createActivity(
      req.user.userId,
      `Created task ${task.title}`
    );

    res.status(201).json(task);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getTasksByProject = async (
  req,
  res
) => {
  try {
    const { projectId } = req.params;

    const tasks =
      await prisma.task.findMany({
        where: {
          projectId,
        },

        include: {
          assignedTo: {
            select: {
              id: true,
              name: true,
              email: true,
              avatar: true,
            },
          },
        },

        orderBy: {
          createdAt: "desc",
        },
      });

    res.json(tasks);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const taskId = req.params.id;

    const {
      title,
      description,
      status,
      priority,
      assignedToId,
      dueDate,
    } = req.body;

    const existingTask =
      await prisma.task.findUnique({
        where: {
          id: taskId,
        },
      });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    if (
      title !== undefined &&
      !title.trim()
    ) {
      return res.status(400).json({
        message: "Task title cannot be empty",
      });
    }

    const task =
      await prisma.task.update({
        where: {
          id: taskId,
        },

        data: {
          ...(title !== undefined && {
            title: title.trim(),
          }),

          ...(description !== undefined && {
            description:
              description.trim(),
          }),

          ...(status !== undefined && {
            status,
          }),

          ...(priority !== undefined && {
            priority,
          }),

          ...(assignedToId !== undefined && {
            assignedToId:
              assignedToId || null,
          }),

          ...(dueDate !== undefined && {
            dueDate:
              dueDate
                ? new Date(dueDate)
                : null,
          }),
        },

        include: {
          assignedTo: {
            select: {
              id: true,
              name: true,
              email: true,
              avatar: true,
            },
          },
        },
      });

    if (
      assignedToId &&
      assignedToId !== existingTask.assignedToId &&
      assignedToId !== req.user.userId
    ) {
      await createNotification(
        assignedToId,
        "Task Assigned",
        `${req.user.name || "A team member"} assigned you "${task.title}".`,
        "TASK_ASSIGNED"
      );
      const io = req.app.get("io");
      if (io) {
        io.to(`user_${assignedToId}`).emit("notification", {
          title: "Task Assigned",
          message: `${req.user.name || "A team member"} assigned you "${task.title}".`,
        });
      }
    }

    await createActivity(
      req.user.userId,
      `Updated task ${task.title}`
    );

    res.json(task);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const updateTaskStatus = async (
  req,
  res
) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const task =
      await prisma.task.update({
        where: {
          id,
        },
        data: {
          status,
        },
      });

      if (status === "DONE") {
        await createActivity(
        req.user.userId,
        `Completed task ${task.title}`
        );
      }

    res.json(task);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteTask = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    await prisma.task.delete({
      where: {
        id,
      },
    });

    res.json({
      message:
        "Task deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getAllUserTasks = async (req, res) => {
  try {
    const { assigned, status, priority, projectId } = req.query;

    const userWorkspaces = await prisma.workspaceMember.findMany({
      where: { userId: req.user.userId },
      select: { workspaceId: true },
    });
    const workspaceIds = userWorkspaces.map((w) => w.workspaceId);

    const projects = await prisma.project.findMany({
      where: { workspaceId: { in: workspaceIds } },
      select: { id: true },
    });
    const projectIds = projects.map((p) => p.id);

    const whereClause = {
      projectId: { in: projectIds },
      ...(projectId && { projectId }),
      ...(status && status !== "ALL" && { status }),
      ...(priority && priority !== "ALL" && { priority }),
      ...(assigned === "me" && { assignedToId: req.user.userId }),
    };

    const tasks = await prisma.task.findMany({
      where: whereClause,
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        project: {
          select: {
            id: true,
            name: true,
            workspaceId: true,
            workspace: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(tasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  createTask,
  getTasksByProject,
  getAllUserTasks,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
const prisma = require("../lib/prisma");
const {createActivity,} = require("../services/activityService");
const {createNotification,} = require("../services/notificationService");

const createProject = async (req, res) => {
  try {
    const { name, description, workspaceId, deadline, status } = req.body;

    if (!name || !workspaceId) {
      return res.status(400).json({
        message: "Name and workspaceId are required",
      });
    }

    const workspace =
      await prisma.workspace.findFirst({
        where: {
          id: workspaceId,
          ownerId: req.user.userId,
        },
      });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }

    const project =
      await prisma.project.create({
        data: {
          name,
          description,
          workspaceId,
          status: status || "ACTIVE",
          deadline: deadline ? new Date(deadline) : null,
        },
      });

      await createActivity(
        req.user.userId,
        `Created project ${project.name}`
      );

    res.status(201).json(project);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getProjectsByWorkspace = async (
  req,
  res
) => {
  try {
    const { workspaceId } = req.params;

    const projects =
      await prisma.project.findMany({
        where: {
          workspaceId,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    res.json(projects);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const linkRepository = async (req, res) => {
  try {

    const { owner, repo } = req.body;

    const projectId = req.params.id;

    const project = await prisma.project.findUnique({

  where: {
    id: projectId,
  },

  include: {

    workspace: true,

  },

});

if (!project) {

  return res.status(404).json({

    message: "Project not found",

  });

}

if (
  project.workspace.ownerId !==
  req.user.userId
) {

  return res.status(403).json({

    message:
      "Only the workspace owner can link or change the GitHub repository.",

  });

}

    const updatedProject =
  await prisma.project.update({

    where: {
      id: projectId,
    },

    data: {
      githubOwner: owner,
      githubRepo: repo,
    },

  });

    await createActivity(
      req.user.userId,
      `Linked GitHub repository ${owner}/${repo}`
    );

    await createNotification(

  req.user.userId,

  "GitHub Connected",

  `${owner}/${repo} has been linked successfully.`

);

    res.json(updatedProject);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }
};

const getProjectById = async (req, res) => {
  try {

    const projectId = req.params.id;

    const project =
      await prisma.project.findUnique({

        where: {
          id: projectId,
        },

        include: {

          workspace: {

            select: {

              ownerId: true,

            },

          },

        },

      });

    if (!project) {

      return res.status(404).json({

        message: "Project not found",

      });

    }

    return res.json(project);

  }

  catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const getAllUserProjects = async (req, res) => {
  try {
    const userWorkspaces = await prisma.workspaceMember.findMany({
      where: { userId: req.user.userId },
      select: { workspaceId: true },
    });

    const workspaceIds = userWorkspaces.map((w) => w.workspaceId);

    const projects = await prisma.project.findMany({
      where: {
        workspaceId: { in: workspaceIds },
      },
      include: {
        workspace: {
          select: {
            id: true,
            name: true,
            ownerId: true,
          },
        },
        _count: {
          select: { tasks: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(projects);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status, deadline } = req.body;

    const project = await prisma.project.findUnique({
      where: { id },
      include: { workspace: true },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const membership = await prisma.workspaceMember.findUnique({
      where: {
        userId_workspaceId: {
          userId: req.user.userId,
          workspaceId: project.workspaceId,
        },
      },
    });

    if (!membership && project.workspace.ownerId !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized to update this project" });
    }

    if (name !== undefined && !name.trim()) {
      return res.status(400).json({ message: "Project name cannot be empty" });
    }

    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(status !== undefined && { status }),
        ...(deadline !== undefined && { deadline: deadline ? new Date(deadline) : null }),
      },
      include: {
        workspace: {
          select: {
            id: true,
            name: true,
            ownerId: true,
          },
        },
      },
    });

    await createActivity(
      req.user.userId,
      `Updated project ${updated.name}`
    );

    res.json(updated);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: { workspace: true },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (project.workspace.ownerId !== req.user.userId) {
      return res.status(403).json({ message: "Only workspace owner can delete projects" });
    }

    await prisma.project.delete({
      where: { id },
    });

    await createActivity(
      req.user.userId,
      `Deleted project ${project.name}`
    );

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  createProject,
  getProjectsByWorkspace,
  getAllUserProjects,
  linkRepository,
  getProjectById,
  updateProject,
  deleteProject,
};
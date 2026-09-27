const prisma = require("../lib/prisma");

const getSummary = async (req, res) => {
  try {
    const userId = req.user.userId;

    const userMemberships = await prisma.workspaceMember.findMany({
      where: { userId },
      select: { workspaceId: true },
    });

    const workspaceIds = userMemberships.map((m) => m.workspaceId);

    const totalWorkspaces = workspaceIds.length;

    const projects = await prisma.project.findMany({
      where: {
        workspaceId: { in: workspaceIds },
      },
      select: {
        id: true,
        name: true,
        status: true,
        deadline: true,
        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
        tasks: {
          select: {
            id: true,
            status: true,
            priority: true,
            assignedToId: true,
            assignedTo: {
              select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const totalProjects = projects.length;

    const allTasks = projects.flatMap((p) => p.tasks);
    const totalTasks = allTasks.length;

    const completedTasks = allTasks.filter((t) => t.status === "DONE").length;
    const inProgressTasks = allTasks.filter((t) => t.status === "IN_PROGRESS").length;
    const testingTasks = allTasks.filter(
      (t) => t.status === "REVIEW" || t.status === "TESTING"
    ).length;
    const todoTasks = allTasks.filter((t) => t.status === "TODO").length;
    const pendingTasks = totalTasks - completedTasks;
    const completionRate =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const projectProgress = projects.map((p) => {
      const pTotal = p.tasks.length;
      const pCompleted = p.tasks.filter((t) => t.status === "DONE").length;
      const progress =
        pTotal > 0 ? Math.round((pCompleted / pTotal) * 100) : 0;

      return {
        id: p.id,
        name: p.name,
        workspaceName: p.workspace?.name || "Workspace",
        status: p.status,
        deadline: p.deadline,
        total: pTotal,
        completed: pCompleted,
        pending: pTotal - pCompleted,
        progress,
      };
    });

    const statusDistribution = [
      { name: "To Do", value: todoTasks, color: "#94a3b8" },
      { name: "In Progress", value: inProgressTasks, color: "#06b6d4" },
      { name: "Testing", value: testingTasks, color: "#a855f7" },
      { name: "Completed", value: completedTasks, color: "#10b981" },
    ];

    const priorityDistribution = [
      {
        priority: "High",
        count: allTasks.filter((t) => t.priority === "HIGH").length,
      },
      {
        priority: "Medium",
        count: allTasks.filter((t) => t.priority === "MEDIUM").length,
      },
      {
        priority: "Low",
        count: allTasks.filter((t) => t.priority === "LOW").length,
      },
    ];

    const memberStats = {};
    allTasks.forEach((task) => {
      if (task.assignedTo) {
        const key = task.assignedTo.id;
        if (!memberStats[key]) {
          memberStats[key] = {
            id: task.assignedTo.id,
            name: task.assignedTo.name || task.assignedTo.email,
            avatar: task.assignedTo.avatar,
            total: 0,
            completed: 0,
          };
        }
        memberStats[key].total++;
        if (task.status === "DONE") {
          memberStats[key].completed++;
        }
      }
    });

    const teamProductivity = Object.values(memberStats).map((m) => ({
      ...m,
      rate: m.total > 0 ? Math.round((m.completed / m.total) * 100) : 0,
    }));

    const recentActivities = await prisma.activity.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 6,
    });

    res.json({
      metrics: {
        totalWorkspaces,
        totalProjects,
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        completionRate,
      },
      projectProgress,
      statusDistribution,
      priorityDistribution,
      teamProductivity,
      recentActivities,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getSummary,
};
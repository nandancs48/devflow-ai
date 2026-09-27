const prisma = require("../lib/prisma");

const checkApproachingDeadlines = async (userId) => {
  try {
    const now = new Date();
    const next24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const upcomingTasks = await prisma.task.findMany({
      where: {
        assignedToId: userId,
        status: { not: "COMPLETED" },
        dueDate: {
          lte: next24h,
        },
      },
      include: {
        project: {
          select: { name: true },
        },
      },
    });

    for (const task of upcomingTasks) {
      // Check if a deadline notification was already sent today for this task
      const existing = await prisma.notification.findFirst({
        where: {
          userId,
          title: "Deadline Approaching",
          message: {
            contains: task.title,
          },
          createdAt: {
            gte: new Date(now.getTime() - 24 * 60 * 60 * 1000),
          },
        },
      });

      if (!existing) {
        const isOverdue = task.dueDate && new Date(task.dueDate) < now;
        await prisma.notification.create({
          data: {
            userId,
            title: "Deadline Approaching",
            message: isOverdue
              ? `Task "${task.title}" in ${task.project.name} is overdue!`
              : `Task "${task.title}" in ${task.project.name} is due within 24 hours.`,
            type: "DEADLINE",
          },
        });
      }
    }
  } catch (err) {
    console.error("Error checking approaching deadlines:", err);
  }
};

const getNotifications = async (req, res) => {
  try {
    // Check for approaching deadlines asynchronously
    await checkApproachingDeadlines(req.user.userId);

    const notifications = await prisma.notification.findMany({
      where: {
        userId: req.user.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(notifications);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    const notification = await prisma.notification.update({
      where: {
        id,
      },
      data: {
        isRead: true,
      },
    });

    res.json(notification);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const markAllAsRead = async (req, res) => {
  try {
    await prisma.notification.updateMany({
      where: {
        userId: req.user.userId,
        isRead: false,
      },
      data: {
        isRead: true,
      },
    });

    res.json({
      message: "All notifications marked as read",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.notification.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Notification deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
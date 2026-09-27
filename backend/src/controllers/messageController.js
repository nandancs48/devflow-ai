const prisma = require("../lib/prisma");
const { createNotification } = require("../services/notificationService");

const getMessages = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const messages = await prisma.message.findMany({
      where: {
        workspaceId,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    res.json(messages);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { workspaceId, content } = req.body;

    if (!workspaceId || !content || !content.trim()) {
      return res.status(400).json({
        message: "WorkspaceId and content are required",
      });
    }

    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        workspaceId,
        senderId: req.user.userId,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Notify other workspace members
    const otherMembers = await prisma.workspaceMember.findMany({
      where: {
        workspaceId,
        userId: { not: req.user.userId },
      },
      select: { userId: true },
    });

    for (const member of otherMembers) {
      await createNotification(
        member.userId,
        "New Message",
        `${message.sender.name || "A member"} sent a message in ${message.workspace.name}`,
        "MESSAGE"
      );
    }

    // Broadcast via socket.io if server attached
    const io = req.app.get("io");
    if (io) {
      io.to(workspaceId).emit("newMessage", message);
      otherMembers.forEach((m) => {
        io.to(`user_${m.userId}`).emit("notification", {
          title: "New Message",
          message: `${message.sender.name} sent a message in ${message.workspace.name}`,
        });
      });
    }

    res.status(201).json(message);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getMessages,
  sendMessage,
};
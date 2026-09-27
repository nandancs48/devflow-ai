require("dotenv").config();

const app = require("./app");
const http = require("http");
const { Server } = require("socket.io");
const prisma = require("./lib/prisma");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinWorkspace", (workspaceId) => {
    socket.join(workspaceId);
    console.log(`User joined workspace ${workspaceId}`);
  });

  socket.on("leaveWorkspace", (workspaceId) => {
    socket.leave(workspaceId);
  });

  socket.on("joinUser", (userId) => {
    socket.join(`user_${userId}`);
  });

  socket.on("typing", ({ workspaceId, userName }) => {
    socket.to(workspaceId).emit("userTyping", { userName, socketId: socket.id });
  });

  socket.on("stopTyping", ({ workspaceId }) => {
    socket.to(workspaceId).emit("userStopTyping", { socketId: socket.id });
  });

  socket.on("sendMessage", async (data) => {
    try {
      const { content, workspaceId, senderId } = data;

      const message = await prisma.message.create({
        data: {
          content,
          workspaceId,
          senderId,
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
      });

      io.to(workspaceId).emit("newMessage", message);
    } catch (err) {
      console.error("Socket message error:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});
const express = require("express");
const cors = require("cors");

const path = require("path");

const authRoutes = require("./routes/authRoutes");
const workspaceRoutes = require("./routes/workspaceRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const messageRoutes = require("./routes/messageRoutes");
const aiRoutes = require("./routes/aiRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const githubRoutes = require("./routes/githubRoutes");

const fileRoutes = require("./routes/fileRoutes");
const activityRoutes = require("./routes/activityRoutes");

const productivityRoutes = require("./routes/productivityRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/activities", activityRoutes);

app.use("/api/github", githubRoutes);
app.use("/api/productivity", productivityRoutes);


app.get("/", (req, res) => {
  res.send("DevFlow AI Backend Running 🚀");
});

module.exports = app;
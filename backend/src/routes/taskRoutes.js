const express = require("express");
const router = express.Router();

const protect =
require("../middleware/authMiddleware");

const {
  createTask,
  getTasksByProject,
  getAllUserTasks,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

router.get("/", protect, getAllUserTasks);
router.post("/", protect, createTask);

router.get(
  "/project/:projectId",
  protect,
  getTasksByProject
);

router.put(
  "/:id/status",
  protect,
  updateTaskStatus
);

router.put(
  "/:id",
  protect,
  updateTask
);

router.delete(
  "/:id",
  protect,
  deleteTask
);

module.exports = router;
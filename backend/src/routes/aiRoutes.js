const express = require("express");
const router = express.Router();

const protect =
require("../middleware/authMiddleware");

const {
  generateTasks,
  importTasks,
  generateSprintPlan,
  summarizeMeeting,
  explainError,
} = require("../controllers/aiController");

router.post(
  "/generate-tasks",
  protect,
  generateTasks
);

router.post(
  "/import-tasks",
  protect,
  importTasks
);

router.post(
  "/sprint-plan",
  protect,
  generateSprintPlan
);

router.post(
  "/summarize",
  protect,
  summarizeMeeting
);

router.post(
  "/explain-error",
  protect,
  explainError
);

module.exports = router;
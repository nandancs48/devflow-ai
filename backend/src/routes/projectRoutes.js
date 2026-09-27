const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createProject,
  getProjectsByWorkspace,
  getAllUserProjects,
  getProjectById,
  updateProject,
  deleteProject,
  linkRepository,
} = require("../controllers/projectController");

router.get("/", protect, getAllUserProjects);
router.post("/", protect, createProject);

router.get(
  "/workspace/:workspaceId",
  protect,
  getProjectsByWorkspace
);

router.get(
  "/:id",
  protect,
  getProjectById
);

router.put(
  "/:id",
  protect,
  updateProject
);

router.delete(
  "/:id",
  protect,
  deleteProject
);

router.put(
  "/:id/github",
  protect,
  linkRepository
);

module.exports = router;
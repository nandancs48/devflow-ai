const express = require("express");

const router = express.Router();

const protect =
require("../middleware/authMiddleware");

const {
  getProfile,
  getRepositories,
  getCommits,
  getIssues,
  getRepository,
} = require("../controllers/githubController");

router.get(
  "/profile",
  protect,
  getProfile
);

router.get(
  "/repos",
  protect,
  getRepositories
);

router.get(
  "/repos/:owner/:repo",
  protect,
  getRepository
);

router.get(
  "/repos/:owner/:repo/commits",
  protect,
  getCommits
);

router.get(
  "/repos/:owner/:repo/issues",
  protect,
  getIssues
);

module.exports = router;
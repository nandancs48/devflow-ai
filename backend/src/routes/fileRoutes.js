const express =
require("express");

const router =
express.Router();

const protect =
require("../middleware/authMiddleware");

const upload =
require(
  "../middleware/uploadMiddleware"
);

const {
  uploadFile,
  getFiles,
} =
require(
  "../controllers/fileController"
);

router.post(
  "/",
  protect,
  upload.single("file"),
  uploadFile
);

router.get(
  "/",
  protect,
  getFiles
);

module.exports =
router;
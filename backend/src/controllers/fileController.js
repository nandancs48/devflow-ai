const prisma = require("../lib/prisma");
const {createActivity,} = require("../services/activityService");

const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({
          message:
            "No file uploaded",
        });
    }

    const file =
      await prisma.file.create({
        data: {
          fileName:
            req.file.filename,

          fileUrl:
            `/uploads/${req.file.filename}`,

          mimeType:
            req.file.mimetype,

          size:
            req.file.size,

          uploaderId:
            req.user.userId,
        },
      });

      await createActivity(
        req.user.userId,
        `Uploaded file ${file.fileName}`
        );

    res.status(201).json(file);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message:
        "Server Error",
    });
  }
};

const getFiles = async (req, res) => {
  try {
    const files =
      await prisma.file.findMany({
        where: {
          uploaderId:
            req.user.userId,
        },
      });

    res.json(files);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message:
        "Server Error",
    });
  }
};

module.exports = {
  uploadFile,
  getFiles,
};
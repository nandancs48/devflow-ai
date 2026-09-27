const prisma = require("../lib/prisma");

const createNotification = async (
  userId,
  title,
  message,
  type = "INFO"
) => {
  return await prisma.notification.create({
    data: {
      userId,
      title,
      message,
      type,
    },
  });
};

module.exports = {
  createNotification,
};
const prisma = require("../lib/prisma");

const createActivity = async (
  userId,
  action
) => {
  try {
    await prisma.activity.create({
      data: {
        userId,
        action,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  createActivity,
};
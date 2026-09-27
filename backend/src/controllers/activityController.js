const prisma = require("../lib/prisma");

const getActivities = async (
  req,
  res
) => {
  try {
    const activities =
      await prisma.activity.findMany({
        where: {
          userId: req.user.userId,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    res.json(activities);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getActivities,
};
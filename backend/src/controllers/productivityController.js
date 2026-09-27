const prisma = require("../lib/prisma");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const getProductivityInsights = async (req, res) => {
  try {
    const projectId = req.params.projectId;

const project = await prisma.project.findUnique({
  where: {
    id: projectId,
  },
});



if (!project) {
  return res.status(404).json({
    message: "Project not found",
  });
}

const tasks = await prisma.task.findMany({
  where: {
    projectId,
  },
});

    if (tasks.length === 0) {
      return res.json({
        message: "No tasks available.",
      });
    }

    let completed = 0;
    let todo = 0;
    let inProgress = 0;
    let review = 0;

    let overdue = 0;
    let completionRate = 0;
    let totalPriorityScore = 0;

    let high = 0;
    let medium = 0;
    let low = 0;

    const today = new Date();

tasks.forEach((task) => {

  if (task.status === "DONE")
    completed++;

  if (task.status === "TODO")
    todo++;

  if (task.status === "IN_PROGRESS")
    inProgress++;

  if (task.status === "REVIEW")
    review++;

  if (task.priority === "HIGH") {
    high++;
    totalPriorityScore += 3;
  }

  if (task.priority === "MEDIUM") {
    medium++;
    totalPriorityScore += 2;
  }

  if (task.priority === "LOW") {
    low++;
    totalPriorityScore += 1;
  }

  if (
    task.dueDate &&
    task.status !== "DONE" &&
    new Date(task.dueDate) < today
  ) {
    overdue++;
  }

});

completionRate =
(
  completed /
  tasks.length
) * 100;



    const prompt = `
You are an Agile Coach.

Analyze this software project.

Project Name:
${project.name}

Statistics:

Total Tasks:
${tasks.length}

Completed:
${completed}

Completion Rate:
${completionRate.toFixed(2)}%

Todo:
${todo}

In Progress:
${inProgress}

Review:
${review}

Overdue:
${overdue}

High Priority:
${high}

Medium Priority:
${medium}

Low Priority:
${low}

Provide:

1. Overall Productivity Score (out of 10)

2. Biggest Risks

3. Sprint Health

4. Suggestions

5. Next Actions

Keep response under 250 words.
`;

    let aiInsights = "";

try {

  const response =
    await ai.models.generateContent({

      model: "gemini-2.5-flash",

      contents: prompt,

    });

  aiInsights = response.text;
  await prisma.project.update({

  where: {
    id: projectId,
  },

  data: {

    aiInsights,

    aiGeneratedAt: new Date(),

  },

});

} catch (error) {

  console.log(
    "Gemini unavailable:",
    error.status || error
  );

  aiInsights = `
Gemini AI is currently unavailable because the API quota has been exceeded.

Project Summary

• Total Tasks: ${tasks.length}
• Completed: ${completed}
• Completion Rate: ${completionRate.toFixed(2)}%
• Overdue Tasks: ${overdue}

Suggestions

• Complete overdue tasks first.
• Prioritize HIGH priority tasks.
• Reduce TODO backlog.
• Review IN_PROGRESS tasks regularly.
`;

}

res.json({

  project: project.name,

  statistics: {

    total: tasks.length,

    completed,

    completionRate:
      completionRate.toFixed(2),

    todo,

    inProgress,

    review,

    overdue,

    high,

    medium,

    low,

  },

  aiInsights,

});
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const refreshProductivityInsights = async (
  req,
  res
) => {

  try {

    const projectId =
      req.params.projectId;

    const project =
      await prisma.project.findUnique({

        where: {
          id: projectId,
        },

      });

    if (!project) {

      return res.status(404).json({

        message:
          "Project not found",

      });

    }

    // Remove old AI analysis

    await prisma.project.update({

      where: {
        id: projectId,
      },

      data: {

        aiInsights: null,

        aiGeneratedAt: null,

      },

    });

    // Reuse existing controller

    req.query.refresh = "true";

    return getProductivityInsights(
      req,
      res
    );

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",

    });

  }

};

module.exports = {
  getProductivityInsights,
  refreshProductivityInsights,
};
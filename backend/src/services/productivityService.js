const prisma = require("../lib/prisma");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateInsights = async (projectId) => {

  const project = await prisma.project.findUnique({
    where: {
      id: projectId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const tasks = await prisma.task.findMany({
    where: {
      projectId,
    },
  });

  if (tasks.length === 0) {
    return {
      message: "No tasks available.",
    };
  }

  let completed = 0;
  let todo = 0;
  let inProgress = 0;
  let review = 0;

  let overdue = 0;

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

    if (task.priority === "HIGH")
      high++;

    if (task.priority === "MEDIUM")
      medium++;

    if (task.priority === "LOW")
      low++;

    if (
      task.dueDate &&
      task.status !== "DONE" &&
      new Date(task.dueDate) < today
    ) {
      overdue++;
    }

  });

  const completionRate =
    (completed / tasks.length) * 100;

  const prompt = `
You are an Agile Coach.

Analyze this software project.

Project Name:
${project.name}

Statistics

Total Tasks: ${tasks.length}

Completed: ${completed}

Completion Rate:
${completionRate.toFixed(2)}%

Todo: ${todo}

In Progress: ${inProgress}

Review: ${review}

Overdue: ${overdue}

High Priority: ${high}

Medium Priority: ${medium}

Low Priority: ${low}

Provide

1. Overall Productivity Score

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

  } catch {

    aiInsights = `
Gemini AI is currently unavailable.

Project Summary

• Total Tasks: ${tasks.length}
• Completed: ${completed}
• Completion Rate: ${completionRate.toFixed(2)}%
• Overdue Tasks: ${overdue}

Suggestions

• Complete overdue tasks first.
• Finish HIGH priority tasks.
• Reduce TODO backlog.
`;

  }

  await prisma.project.update({

    where: {
      id: projectId,
    },

    data: {

      aiInsights,

      aiGeneratedAt: new Date(),

    },

  });

  return {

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

    generatedAt: new Date(),

    cached: false,

  };

};

module.exports = {
  generateInsights,
};
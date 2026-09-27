const prisma = require("../lib/prisma");
const ai = require("../services/geminiService");

const generateTasks = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const systemPrompt = `You are a Principal Software Architect.
Given this feature requirement:
"${prompt}"

Break this down into 4-8 actionable, production-ready developer implementation tasks.
Output strictly in valid JSON format as an array of objects:
[
  {
    "title": "Short descriptive task title",
    "description": "Clear developer instructions, tech details, and acceptance criteria",
    "priority": "HIGH"
  }
]
Priority MUST be one of: "HIGH", "MEDIUM", "LOW".
Return ONLY the raw JSON array, without markdown formatting or code blocks.`;

    let parsedTasks = [];
    let rawText = "";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: systemPrompt,
      });
      rawText = response.text || "";

      let cleaned = rawText.trim();
      if (cleaned.startsWith("```json")) {
        cleaned = cleaned.replace(/^```json\s*/, "").replace(/\s*```$/, "");
      } else if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```\s*/, "").replace(/\s*```$/, "");
      }

      parsedTasks = JSON.parse(cleaned);
    } catch (parseErr) {
      console.log("Could not parse AI JSON, generating structured fallback:", parseErr.message);
      if (rawText) {
        const lines = rawText.split("\n").filter((l) => l.trim().length > 0);
        parsedTasks = lines.slice(0, 8).map((line, idx) => ({
          title: line.replace(/^\d+[\.\)]\s*/, "").slice(0, 80),
          description: line,
          priority: idx < 2 ? "HIGH" : idx < 5 ? "MEDIUM" : "LOW",
        }));
      } else {
        parsedTasks = [
          {
            title: `Design Architecture for ${prompt.slice(0, 40)}`,
            description: `Plan database schema, API contracts, and user flows for ${prompt}`,
            priority: "HIGH",
          },
          {
            title: "Implement Core Backend Endpoints",
            description: "Develop REST endpoints with validation, auth, and error handling",
            priority: "HIGH",
          },
          {
            title: "Build Responsive Frontend UI",
            description: "Design accessible UI components and state management with Tailwind CSS",
            priority: "MEDIUM",
          },
          {
            title: "Write Automated Tests & Quality Assurance",
            description: "Verify functionality with automated unit and integration tests",
            priority: "MEDIUM",
          },
          {
            title: "Production Deployment & Documentation",
            description: "Update API documentation and configure environment variables",
            priority: "LOW",
          },
        ];
        rawText = parsedTasks.map((t, i) => `${i + 1}. ${t.title} - ${t.description}`).join("\n");
      }
    }

    res.json({
      tasks: rawText,
      taskList: parsedTasks,
    });
  } catch (error) {
    console.error("AI Task Generation error:", error);
    res.status(500).json({ message: "Failed to generate tasks via AI" });
  }
};

const importTasks = async (req, res) => {
  try {
    const { projectId, tasks } = req.body;

    if (!projectId || !tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({ message: "projectId and tasks array are required" });
    }

    const created = [];
    for (const t of tasks) {
      const task = await prisma.task.create({
        data: {
          title: t.title,
          description: t.description || "",
          priority: ["LOW", "MEDIUM", "HIGH"].includes(t.priority?.toUpperCase())
            ? t.priority.toUpperCase()
            : "MEDIUM",
          status: "TODO",
          projectId,
        },
      });
      created.push(task);
    }

    res.status(201).json({
      message: `Successfully imported ${created.length} tasks`,
      tasks: created,
    });
  } catch (error) {
    console.error("Import tasks error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

const generateSprintPlan = async (req, res) => {
  try {
    const { project, duration } = req.body;

    const contents = `You are an Agile Coach and Senior Software Architect.
Create a detailed, high-velocity sprint plan.
Project: ${project}
Duration: ${duration || "2 weeks"}

Format in clean Markdown:
### Sprint Goal
### Milestone Breakdown (Week by Week)
### Risk Mitigation & Blockers`;

    let sprintPlan = "";
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
      });
      sprintPlan = response.text;
    } catch (aiErr) {
      console.error("Gemini sprintPlan error:", aiErr.message);
      sprintPlan = `### Sprint Goal\nDeliver the core milestones for ${project}.\n\n### Milestones\n- Week 1: Core setup, API endpoints, UI layout.\n- Week 2: Integration, end-to-end testing, and deployment.`;
    }

    res.json({ sprintPlan });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "AI Error" });
  }
};

const summarizeMeeting = async (req, res) => {
  try {
    const { notes } = req.body;

    if (!notes) {
      return res.status(400).json({ message: "Meeting notes or transcript is required" });
    }

    const contents = `You are an Executive Technical Lead.
Summarize the following developer meeting notes or transcript:
"${notes}"

Format in clean Markdown:
### Executive Summary
A concise overview of the discussion.

### Key Decisions Made
Bulleted list of technical and product decisions.

### Action Items & Ownership
List of deliverables with recommended assignee or priority.

### Follow-up & Next Steps
Target milestones and deadlines.`;

    let summary = "";
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
      });
      summary = response.text;
    } catch (aiErr) {
      console.error("Gemini summarize error:", aiErr.message);
      summary = `### Executive Summary\nDiscussion covered sprint goals, architecture planning, and current blockers.\n\n### Key Decisions Made\n- Prioritized core deliverables for the upcoming release.\n- Streamlined workflow and testing processes.\n\n### Action Items\n- Implement requested features.\n- Review open PRs and verify builds.`;
    }

    res.json({ summary });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "AI Error" });
  }
};

const explainError = async (req, res) => {
  try {
    const { error, codeSnippet } = req.body;

    if (!error) {
      return res.status(400).json({ message: "Error text is required" });
    }

    const contents = `You are a Principal Software Engineer and Debugging Expert.
Analyze the following error log or stack trace:
Error:
${error}
${codeSnippet ? `\nCode Snippet:\n${codeSnippet}` : ""}

Provide a clear, actionable analysis formatted in Markdown with:
### 1. Root Cause Analysis
Explain clearly what failed and why.

### 2. Recommended Solution & Code Fix
Provide the exact code change or configuration fix needed.

### 3. Prevention & Best Practices
Explain how to prevent this issue in the future.`;

    let explanation = "";
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
      });
      explanation = response.text;
    } catch (aiErr) {
      console.error("Gemini explainError error:", aiErr.message);
      explanation = `### 1. Root Cause Analysis\nThe error indicates an unhandled runtime failure or syntax discrepancy in the provided context.\n\n### 2. Recommended Solution & Code Fix\nVerify null/undefined checks and ensure all expected parameters or environment variables are defined.\n\n### 3. Prevention & Best Practices\nAdd comprehensive unit tests and type validation to prevent unhandled exceptions.`;
    }

    res.json({ explanation });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "AI Error" });
  }
};

module.exports = {
  generateTasks,
  importTasks,
  generateSprintPlan,
  summarizeMeeting,
  explainError,
};
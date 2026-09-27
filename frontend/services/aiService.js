import API from "./api";

export const generateTasks = async ({ prompt }) => {
  const response = await API.post("/ai/generate-tasks", { prompt });
  return response.data;
};

export const importTasks = async ({ projectId, tasks }) => {
  const response = await API.post("/ai/import-tasks", { projectId, tasks });
  return response.data;
};

export const generateSprintPlan = async ({ project, duration }) => {
  const response = await API.post("/ai/sprint-plan", { project, duration });
  return response.data;
};

export const summarizeMeeting = async ({ notes }) => {
  const response = await API.post("/ai/summarize", { notes });
  return response.data;
};

export const explainError = async ({ error, codeSnippet }) => {
  const response = await API.post("/ai/explain-error", { error, codeSnippet });
  return response.data;
};

import API from "./api";

export const getAllTasks = async (params = {}) => {
  const response = await API.get("/tasks", { params });
  return response.data;
};
export const getTasksByProject = async (projectId) => {
  const response = await API.get(
    `/tasks/project/${projectId}`
  );

  return response.data;
};

export const createTask = async (data) => {
  const response = await API.post(
    "/tasks",
    data
  );

  return response.data;
};

export const updateTaskStatus = async ({
  taskId,
  status,
}) => {
  const response = await API.put(
    `/tasks/${taskId}/status`,
    { status }
  );

  return response.data;
};

export const updateTask = async ({
  taskId,
  data,
}) => {
  const response = await API.put(
    `/tasks/${taskId}`,
    data
  );

  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await API.delete(
    `/tasks/${taskId}`
  );

  return response.data;
};
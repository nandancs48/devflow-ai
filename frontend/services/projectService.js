import API from "./api";

export const getAllProjects = async () => {
  const response = await API.get("/projects");
  return response.data;
};

export const getAllUserProjects = getAllProjects;

export const getProjectsByWorkspace = async (
  workspaceId
) => {
  const response = await API.get(
    `/projects/workspace/${workspaceId}`
  );

  return response.data;
};

export const createProject = async (data) => {
  const response = await API.post(
    "/projects",
    data
  );

  return response.data;
};

export const getProjectById = async (
  projectId
) => {
  const response = await API.get(
    `/projects/${projectId}`
  );

  return response.data;
};

export const updateProject = async (projectId, data) => {
  const response = await API.put(`/projects/${projectId}`, data);
  return response.data;
};

export const deleteProject = async (projectId) => {
  const response = await API.delete(`/projects/${projectId}`);
  return response.data;
};

export const linkGithubRepository = async (
  projectId,
  owner,
  repo
) => {
  const response = await API.put(
    `/projects/${projectId}/github`,
    {
      owner,
      repo,
    }
  );

  return response.data;
};
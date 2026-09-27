import API from "./api";

export const getWorkspaces = async () => {
  const response = await API.get(
    "/workspaces"
  );

  return response.data;
};

export const createWorkspace = async (
  data
) => {
  const response = await API.post(
    "/workspaces",
    data
  );

  return response.data;
};

export const getWorkspaceById = async (workspaceId) => {
  const response = await API.get(`/workspaces/${workspaceId}`);
  return response.data;
};

export const updateWorkspace = async (workspaceId, data) => {
  const response = await API.put(`/workspaces/${workspaceId}`, data);
  return response.data;
};

export const deleteWorkspace = async (workspaceId) => {
  const response = await API.delete(`/workspaces/${workspaceId}`);
  return response.data;
};

export const getWorkspaceMembers = async (
  workspaceId
) => {
  const response = await API.get(
    `/workspaces/${workspaceId}/members`
  );

  return response.data;
};

export const inviteWorkspaceMember = async ({
  workspaceId,
  email,
}) => {
  const response = await API.post(
    `/workspaces/${workspaceId}/invite`,
    { email }
  );

  return response.data;
};

export const removeMember = async (
  workspaceId,
  userId
) => {

  const response = await API.delete(

    `/workspaces/${workspaceId}/members/${userId}`

  );

  return response.data;

};
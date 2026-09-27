import API from "./api";

export const getMessagesByWorkspace = async (workspaceId) => {
  const response = await API.get(`/messages/${workspaceId}`);
  return response.data;
};

export const sendMessage = async ({ workspaceId, content }) => {
  const response = await API.post("/messages", {
    workspaceId,
    content,
  });
  return response.data;
};

import API from "./api";

export const getProductivityInsights =
async (
  projectId,
  refresh = false
) => {

  const response =
    await API.get(

      `/productivity/${projectId}/productivity`,

      {

        params: {

          refresh,

        },

      }

    );

  return response.data;

};

export const refreshProductivityInsights = async (
  projectId
) => {

  const response =
    await API.post(
      `/productivity/${projectId}/refresh`
    );

  return response.data;

};
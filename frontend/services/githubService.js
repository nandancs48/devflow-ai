import API from "./api";

export const getGithubProfile = async () => {
  const response = await API.get(
    "/github/profile"
  );

  return response.data;
};

export const getGithubRepositories =
  async () => {
    const response = await API.get(
      "/github/repos"
    );

    return response.data;
  };

export const getGithubCommits = async (
  owner,
  repo
) => {
  const response = await API.get(
    `/github/repos/${owner}/${repo}/commits`
  );

  return response.data;
};

export const getGithubIssues = async (
  owner,
  repo
) => {
  const response = await API.get(
    `/github/repos/${owner}/${repo}/issues`
  );

  return response.data;
};

export const getGithubRepository = async (
  owner,
  repo
) => {
  const response = await API.get(
    `/github/repos/${owner}/${repo}`
  );

  return response.data;
};
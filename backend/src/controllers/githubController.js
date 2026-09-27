const axios = require("axios");

const getProfile = async (req, res) => {
  try {

    const response = await axios.get(
      "https://api.github.com/user",
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );


    const profile = {
    login: response.data.login,
    name: response.data.name,
    avatar: response.data.avatar_url,
    profileUrl: response.data.html_url,
    bio: response.data.bio,
    company: response.data.company,
    location: response.data.location,
    blog: response.data.blog,
    publicRepos: response.data.public_repos,
    followers: response.data.followers,
    following: response.data.following,
    createdAt: response.data.created_at,
    };
    res.json(profile);

  } catch (error) {

    console.log(error.response?.data || error);

    res.status(500).json({
      message: "GitHub Error",
    });

  }
};

const getRepositories = async (req, res) => {
  try {

    const response = await axios.get(
      "https://api.github.com/user/repos",
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

    const repositories = response.data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      openIssues: repo.open_issues_count,
      visibility: repo.private ? "Private" : "Public",
      defaultBranch: repo.default_branch,
      updatedAt: repo.updated_at,
      url: repo.html_url,
    }));

    res.json(repositories);

  } catch (error) {

    console.log(error.response?.data || error);

    res.status(500).json({
      message: "GitHub Error",
    });

  }
};

const getCommits = async (req, res) => {
  try {

    const { owner, repo } = req.params;

    const response = await axios.get(
      `https://api.github.com/repos/${owner}/${repo}/commits`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

    const commits = response.data.map((commit) => ({
      sha: commit.sha,
      message: commit.commit.message,
      author: commit.commit.author.name,
      email: commit.commit.author.email,
      date: commit.commit.author.date,
      url: commit.html_url,
    }));

    res.json(commits);

  } catch (error) {

    console.log(error.response?.data || error);

    res.status(500).json({
      message: "GitHub Error",
    });

  }
};

const getIssues = async (req, res) => {
  try {

    const { owner, repo } = req.params;

    const response = await axios.get(
      `https://api.github.com/repos/${owner}/${repo}/issues`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

    const issues = response.data
      .filter(issue => !issue.pull_request)
      .map((issue) => ({
        id: issue.id,
        title: issue.title,
        state: issue.state,
        comments: issue.comments,
        createdAt: issue.created_at,
        url: issue.html_url,
      }));

    res.json(issues);

  } catch (error) {

    console.log(error.response?.data || error);

    res.status(500).json({
      message: "GitHub Error",
    });

  }
};

const getRepository = async (req, res) => {
  try {
    const { owner, repo } = req.params;

    const response = await axios.get(
      `https://api.github.com/repos/${owner}/${repo}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

    const repository = {
      id: response.data.id,
      name: response.data.name,
      fullName: response.data.full_name,
      description: response.data.description,
      language: response.data.language,
      stars: response.data.stargazers_count,
      forks: response.data.forks_count,
      openIssues: response.data.open_issues_count,
      visibility: response.data.private
        ? "Private"
        : "Public",
      defaultBranch: response.data.default_branch,
      url: response.data.html_url,
      createdAt: response.data.created_at,
      updatedAt: response.data.updated_at,
    };

    res.json(repository);

  } catch (error) {
    console.log(
      error.response?.data || error
    );

    res.status(500).json({
      message: "GitHub Error",
    });
  }
};

module.exports = {
  getProfile,
  getRepositories,
  getCommits,
  getIssues,
  getRepository,
};
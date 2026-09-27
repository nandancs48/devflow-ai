"use client";

import {
  useQuery,
} from "@tanstack/react-query";

import {
  X,
  GitCommitHorizontal,
  CircleDot,
  ExternalLink,
  GitBranch,
  RefreshCw,
} from "lucide-react";

import {
  getGithubRepository,
  getGithubCommits,
  getGithubIssues,
} from "@/services/githubService";

export default function GithubDashboardModal({
  open,
  onClose,
  owner,
  repo,
  onChangeRepository,
  isOwner,
}) {
    const {
  data: repository,
  isLoading: repositoryLoading,
  isError: repositoryError,
  refetch: refetchRepository,
} = useQuery({
  queryKey: [
    "githubRepository",
    owner,
    repo,
  ],

  queryFn: () =>
    getGithubRepository(
      owner,
      repo
    ),

  enabled:
    open &&
    Boolean(owner) &&
    Boolean(repo),
});


  const {
    data: commits = [],
    isLoading: commitsLoading,
    isError: commitsError,
    refetch: refetchCommits,
  } = useQuery({
    queryKey: [
      "githubCommits",
      owner,
      repo,
    ],

    queryFn: () =>
      getGithubCommits(
        owner,
        repo
      ),

    enabled:
      open &&
      Boolean(owner) &&
      Boolean(repo),
  });

  const {
    data: issues = [],
    isLoading: issuesLoading,
    isError: issuesError,
    refetch: refetchIssues,
  } = useQuery({
    queryKey: [
      "githubIssues",
      owner,
      repo,
    ],

    queryFn: () =>
      getGithubIssues(
        owner,
        repo
      ),

    enabled:
      open &&
      Boolean(owner) &&
      Boolean(repo),
  });

  if (!open) {
    return null;
  }

  const refreshGithub = () => {
    refetchRepository();
    refetchCommits();
    refetchIssues();
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(
      date
    ).toLocaleString();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">

        {/* HEADER */}

        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-800 bg-slate-950 px-6 py-5">

          <div>

            <div className="flex items-center gap-2">

              <GitBranch
                size={20}
                className="text-violet-400"
              />

              <h2 className="text-xl font-semibold text-white">
                GitHub Repository
              </h2>

            </div>

            <p className="mt-2 text-sm text-slate-400">
              {owner}/{repo}
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        <div className="p-6">

          {/* ACTIONS */}

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={refreshGithub}
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:border-cyan-500 hover:text-cyan-400"
            >
              <RefreshCw size={15} />
              Refresh
            </button>

          {isOwner && (
            <button
              type="button"
              onClick={onChangeRepository}
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:border-violet-500 hover:text-violet-400"
            >
              Change Repository
            </button>

          )}

          </div>

          {/* repository detail */}

          {repositoryLoading && (
  <div className="mt-6 flex h-28 items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
  </div>
)}

{repositoryError && (
  <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
    Unable to load repository information.
  </div>
)}

{repository && (
  <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-5">

    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

      <div>
        <h3 className="text-lg font-semibold text-white">
          {repository.fullName}
        </h3>

        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          {repository.description ||
            "No repository description."}
        </p>
      </div>

      <a
        href={repository.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:border-cyan-500 hover:text-cyan-400"
      >
        <ExternalLink size={15} />
        GitHub
      </a>

    </div>

    <div className="mt-5 flex flex-wrap gap-2">

      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
        {repository.visibility}
      </span>

      {repository.language && (
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          {repository.language}
        </span>
      )}

      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
        Branch: {repository.defaultBranch}
      </span>

    </div>

    <div className="mt-5 grid grid-cols-3 gap-3">

      <div className="rounded-lg bg-slate-950 p-3">
        <p className="text-xl font-bold">
          {repository.stars}
        </p>

        <p className="text-xs text-slate-500">
          Stars
        </p>
      </div>

      <div className="rounded-lg bg-slate-950 p-3">
        <p className="text-xl font-bold">
          {repository.forks}
        </p>

        <p className="text-xs text-slate-500">
          Forks
        </p>
      </div>

      <div className="rounded-lg bg-slate-950 p-3">
        <p className="text-xl font-bold">
          {repository.openIssues}
        </p>

        <p className="text-xs text-slate-500">
          Open Issues
        </p>
      </div>

    </div>

  </div>
)}

          {/* SUMMARY */}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

              <GitCommitHorizontal
                size={20}
                className="text-cyan-400"
              />

              <p className="mt-4 text-2xl font-bold">
                {commitsLoading
                  ? "—"
                  : commits.length}
              </p>

              <p className="text-sm text-slate-500">
                Recent commits loaded
              </p>

            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

              <CircleDot
                size={20}
                className="text-violet-400"
              />

              <p className="mt-4 text-2xl font-bold">
                {issuesLoading
                  ? "—"
                  : issues.length}
              </p>

              <p className="text-sm text-slate-500">
                Open issues
              </p>

            </div>

          </div>

          {/* COMMITS */}

          <section className="mt-8">

            <div>
              <h3 className="text-lg font-semibold">
                Recent Commits
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Latest development activity from this repository.
              </p>
            </div>

            {commitsLoading && (
              <div className="flex h-32 items-center justify-center">

                <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

              </div>
            )}

            {commitsError && (
              <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                Unable to load commits.
              </div>
            )}

            {!commitsLoading &&
              !commitsError &&
              commits.length === 0 && (

                <div className="mt-4 rounded-lg border border-dashed border-slate-700 p-8 text-center text-sm text-slate-500">
                  No commits found.
                </div>

              )}

            {!commitsLoading &&
              !commitsError &&
              commits.length > 0 && (

                <div className="mt-4 space-y-3">

                  {commits
                    .slice(0, 10)
                    .map((commit) => (

                      <div
                        key={commit.sha}
                        className="rounded-xl border border-slate-800 bg-slate-900 p-4"
                      >

                        <div className="flex items-start gap-3">

                          <GitCommitHorizontal
                            size={17}
                            className="mt-0.5 shrink-0 text-cyan-400"
                          />

                          <div className="min-w-0 flex-1">

                            <p className="break-words text-sm font-medium text-slate-200">
                              {commit.message}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">

                              <span>
                                {commit.author}
                              </span>

                              <span>
                                {formatDate(
                                  commit.date
                                )}
                              </span>

                              <span className="font-mono">
                                {commit.sha.slice(
                                  0,
                                  7
                                )}
                              </span>

                            </div>

                          </div>

                          {commit.url && (
                            <a
                              href={commit.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) =>
                                e.stopPropagation()
                              }
                              className="shrink-0 rounded-md p-2 text-slate-500 hover:bg-slate-800 hover:text-white"
                              title="View commit"
                            >
                              <ExternalLink
                                size={15}
                              />
                            </a>
                          )}

                        </div>

                      </div>

                    ))}

                </div>

              )}

          </section>

          {/* ISSUES */}

          <section className="mt-10">

            <div>
              <h3 className="text-lg font-semibold">
                Open Issues
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Issues currently returned by the connected repository.
              </p>
            </div>

            {issuesLoading && (
              <div className="flex h-32 items-center justify-center">

                <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-violet-400" />

              </div>
            )}

            {issuesError && (
              <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                Unable to load issues.
              </div>
            )}

            {!issuesLoading &&
              !issuesError &&
              issues.length === 0 && (

                <div className="mt-4 rounded-lg border border-dashed border-slate-700 p-8 text-center text-sm text-slate-500">
                  No open issues.
                </div>

              )}

            {!issuesLoading &&
              !issuesError &&
              issues.length > 0 && (

                <div className="mt-4 space-y-3">

                  {issues
                    .slice(0, 10)
                    .map((issue) => (

                      <div
                        key={issue.id}
                        className="rounded-xl border border-slate-800 bg-slate-900 p-4"
                      >

                        <div className="flex items-start gap-3">

                          <CircleDot
                            size={17}
                            className="mt-0.5 shrink-0 text-violet-400"
                          />

                          <div className="min-w-0 flex-1">

                            <p className="break-words text-sm font-medium text-slate-200">
                              {issue.title}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">

                              <span>
                                {issue.state}
                              </span>

                              <span>
                                {issue.comments} comments
                              </span>

                              <span>
                                {formatDate(
                                  issue.createdAt
                                )}
                              </span>

                            </div>

                          </div>

                          {issue.url && (
                            <a
                              href={issue.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 rounded-md p-2 text-slate-500 hover:bg-slate-800 hover:text-white"
                              title="View issue"
                            >
                              <ExternalLink
                                size={15}
                              />
                            </a>
                          )}

                        </div>

                      </div>

                    ))}

                </div>

              )}

          </section>

        </div>

      </div>

    </div>
  );
}
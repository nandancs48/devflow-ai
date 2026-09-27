"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getGithubProfile,
  getGithubRepositories,
  getGithubCommits,
  getGithubIssues,
} from "@/services/githubService";
import {
  GitBranch,
  GitCommit,
  AlertCircle,
  Star,
  GitFork,
  ExternalLink,
  Users,
  FolderGit2,
  Calendar,
  Code,
  Search,
} from "lucide-react";

export default function GitHubPage() {
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("repositories"); // "repositories", "commits", "issues"

  // Fetch GitHub Profile
  const {
    data: profile,
    isLoading: loadingProfile,
    isError: profileError,
  } = useQuery({
    queryKey: ["githubProfile"],
    queryFn: getGithubProfile,
    retry: 1,
  });

  // Fetch Repositories
  const {
    data: repositories = [],
    isLoading: loadingRepos,
    isError: reposError,
  } = useQuery({
    queryKey: ["githubRepos"],
    queryFn: getGithubRepositories,
    retry: 1,
  });

  const owner = profile?.login;
  const currentRepoName = selectedRepo?.name || repositories[0]?.name;

  // Fetch Commits for selected repo
  const {
    data: commits = [],
    isLoading: loadingCommits,
  } = useQuery({
    queryKey: ["githubCommits", owner, currentRepoName],
    queryFn: () => getGithubCommits(owner, currentRepoName),
    enabled: !!owner && !!currentRepoName && activeTab === "commits",
  });

  // Fetch Issues for selected repo
  const {
    data: issues = [],
    isLoading: loadingIssues,
  } = useQuery({
    queryKey: ["githubIssues", owner, currentRepoName],
    queryFn: () => getGithubIssues(owner, currentRepoName),
    enabled: !!owner && !!currentRepoName && activeTab === "issues",
  });

  const filteredRepos = repositories.filter((repo) =>
    repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* GitHub Profile Header */}
      {loadingProfile ? (
        <div className="h-32 rounded-2xl border border-slate-800 bg-slate-900/50 animate-pulse flex items-center p-6" />
      ) : profileError ? (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 flex items-start gap-4">
          <AlertCircle className="text-amber-400 mt-1 shrink-0" size={22} />
          <div>
            <h3 className="text-base font-semibold text-white">GitHub Connection Notice</h3>
            <p className="mt-1 text-xs text-slate-300">
              GitHub token is currently unauthenticated or rate-limited. Update your <code className="bg-slate-900 px-1.5 py-0.5 rounded text-cyan-400">GITHUB_TOKEN</code> in <code className="bg-slate-900 px-1.5 py-0.5 rounded text-cyan-400">backend/.env</code> to sync live repositories.
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={profile?.avatar || "https://github.com/identicons/default.png"}
              alt={profile?.name || "GitHub User"}
              className="h-16 w-16 rounded-full border-2 border-cyan-500/30 object-cover shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white">
                  {profile?.name || profile?.login}
                </h1>
                <span className="text-xs text-slate-400">@{profile?.login}</span>
              </div>
              <p className="mt-1 text-xs text-slate-300 max-w-lg">
                {profile?.bio || "GitHub integration connected with DevFlow AI"}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <FolderGit2 size={14} className="text-cyan-400" />
                  {profile?.publicRepos || 0} Repositories
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={14} className="text-cyan-400" />
                  {profile?.followers || 0} Followers
                </span>
              </div>
            </div>
          </div>

          <a
            href={profile?.profileUrl || `https://github.com/${profile?.login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white transition w-fit border border-slate-700 shadow-sm"
          >
            <span>View on GitHub</span>
            <ExternalLink size={14} />
          </a>
        </div>
      )}

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          {[
            { id: "repositories", label: "Repositories", icon: FolderGit2, count: repositories.length },
            { id: "commits", label: "Recent Commits", icon: GitCommit },
            { id: "issues", label: "Open Issues", icon: AlertCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white border border-transparent"
                }`}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className="rounded-full bg-slate-800 px-1.5 py-0.2 text-[10px] text-slate-400">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === "repositories" && (
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter repositories..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>
        )}

        {(activeTab === "commits" || activeTab === "issues") && repositories.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Repository:</span>
            <select
              value={currentRepoName}
              onChange={(e) => {
                const found = repositories.find((r) => r.name === e.target.value);
                setSelectedRepo(found);
              }}
              className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
            >
              {repositories.map((repo) => (
                <option key={repo.id} value={repo.name}>
                  {repo.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Content Panes */}
      {activeTab === "repositories" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loadingRepos ? (
            <div className="col-span-full py-16 text-center text-slate-500">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent mx-auto mb-2" />
              <p className="text-xs">Loading repositories...</p>
            </div>
          ) : filteredRepos.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center text-slate-500">
              <FolderGit2 size={36} className="mx-auto mb-2 text-slate-600" />
              <p className="text-sm">No repositories found</p>
            </div>
          ) : (
            filteredRepos.map((repo) => (
              <div
                key={repo.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col justify-between hover:border-slate-700 transition group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-white text-sm truncate group-hover:text-cyan-400 transition">
                      {repo.name}
                    </h3>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-400 border border-slate-700">
                      {repo.visibility}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {repo.description || "No description provided."}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <Code size={12} className="text-cyan-400" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} />
                      {repo.forks}
                    </span>
                  </div>

                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-cyan-400 transition p-1"
                    title="Open on GitHub"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Commits Tab */}
      {activeTab === "commits" && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <GitCommit size={18} className="text-cyan-400" />
            Recent Commits on {currentRepoName}
          </h3>

          {loadingCommits ? (
            <div className="py-12 text-center text-slate-500">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent mx-auto mb-2" />
              <p className="text-xs">Fetching commit history...</p>
            </div>
          ) : commits.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No commit history available for this repository.
            </div>
          ) : (
            <div className="space-y-3">
              {commits.slice(0, 15).map((commit) => (
                <div
                  key={commit.sha}
                  className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/50 hover:border-slate-700 transition"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-slate-800 text-cyan-400 mt-0.5 shrink-0">
                      <GitCommit size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {commit.message}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {commit.author} &bull; {new Date(commit.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <a
                    href={commit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-md border border-cyan-500/20 hover:bg-cyan-500/20 shrink-0 transition"
                  >
                    {commit.sha.slice(0, 7)}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Issues Tab */}
      {activeTab === "issues" && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <AlertCircle size={18} className="text-cyan-400" />
            Open Issues on {currentRepoName}
          </h3>

          {loadingIssues ? (
            <div className="py-12 text-center text-slate-500">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent mx-auto mb-2" />
              <p className="text-xs">Fetching repository issues...</p>
            </div>
          ) : issues.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No open issues on this repository.
            </div>
          ) : (
            <div className="space-y-3">
              {issues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/50 hover:border-slate-700 transition"
                >
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-white truncate">
                      {issue.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Created {new Date(issue.createdAt).toLocaleDateString()} &bull; {issue.comments} comments
                    </p>
                  </div>

                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 hover:underline shrink-0"
                  >
                    View Issue &rarr;
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import {
  useState,
} from "react";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  X,
  GitBranch,
  Lock,
  Globe,
  Search,
} from "lucide-react";

import {
  getGithubRepositories,
} from "@/services/githubService";

import {
  linkGithubRepository,
} from "@/services/projectService";

export default function ConnectGithubModal({
  open,
  onClose,
  projectId,
}) {
  const queryClient =
    useQueryClient();

  const [search, setSearch] =
    useState("");

  const [error, setError] =
    useState("");

  const {
    data: repositories = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: [
      "githubRepositories",
    ],

    queryFn:
      getGithubRepositories,

    enabled: open,
  });

  const linkMutation =
    useMutation({
      mutationFn: ({
        owner,
        repo,
      }) =>
        linkGithubRepository(
          projectId,
          owner,
          repo
        ),

      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: [
            "project",
            projectId,
          ],
        });

        onClose();
      },

      onError: (error) => {
        setError(
          error.response?.data?.message ||
            "Unable to link repository."
        );
      },
    });

  if (!open) {
    return null;
  }

  const filteredRepositories =
    repositories.filter((repo) =>
      repo.fullName
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const handleConnect = (
    repository
  ) => {
    const [
      owner,
      repo,
    ] =
      repository.fullName.split(
        "/"
      );

    setError("");

    linkMutation.mutate({
      owner,
      repo,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">

        {/* Header */}

        <div className="flex items-start justify-between border-b border-slate-800 px-6 py-5">

          <div>

            <h2 className="text-xl font-semibold text-white">
              Connect GitHub Repository
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Select a repository for this project.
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

        {/* Search */}

        <div className="border-b border-slate-800 p-5">

          <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900 px-4">

            <Search
              size={17}
              className="text-slate-500"
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search repositories..."
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-600"
            />

          </div>

        </div>

        {/* Repository List */}

        <div className="max-h-[55vh] overflow-y-auto p-5">

          {isLoading && (
            <div className="flex h-40 items-center justify-center">

              <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

            </div>
          )}

          {isError && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              Unable to load GitHub repositories.
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {!isLoading &&
            !isError &&
            filteredRepositories.length ===
              0 && (

              <div className="py-12 text-center text-sm text-slate-500">
                No repositories found.
              </div>

            )}

          <div className="space-y-3">

            {filteredRepositories.map(
              (repository) => (

                <div
                  key={
                    repository.id
                  }
                  className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 sm:flex-row sm:items-center sm:justify-between"
                >

                  <div className="min-w-0">

                    <div className="flex items-center gap-2">

                      <GitBranch
                        size={16}
                        className="shrink-0 text-violet-400"
                      />

                      <p className="truncate font-medium text-slate-100">
                        {
                          repository.fullName
                        }
                      </p>

                    </div>

                    {repository.description && (
                      <p className="mt-2 line-clamp-2 text-xs text-slate-500">
                        {
                          repository.description
                        }
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">

                      {repository.visibility ===
                      "Private" ? (
                        <span className="flex items-center gap-1">
                          <Lock size={12} />
                          Private
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Globe size={12} />
                          Public
                        </span>
                      )}

                      {repository.language && (
                        <span>
                          {
                            repository.language
                          }
                        </span>
                      )}

                      <span>
                        ★{" "}
                        {
                          repository.stars
                        }
                      </span>

                    </div>

                  </div>

                  <button
                    type="button"
                    disabled={
                      linkMutation.isPending
                    }
                    onClick={() =>
                      handleConnect(
                        repository
                      )
                    }
                    className="shrink-0 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
                  >
                    Connect
                  </button>

                </div>

              )
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
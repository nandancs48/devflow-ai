"use client";

import {
  useState,
} from "react";

import {
  useQuery,
} from "@tanstack/react-query";

import {
  Plus,
  FolderOpen,
} from "lucide-react";

import {
  getWorkspaces,
} from "@/services/workspaceService";

import WorkspaceCard from "@/components/workspace/WorkspaceCard";

import CreateWorkspaceModal from "@/components/workspace/CreateWorkspaceModal";
import { useAuth } from "@/context/AuthContext";

export default function WorkspacesPage() {
  const { user } = useAuth();
  const [modalOpen, setModalOpen] =
    useState(false);

  const {
    data: workspaces = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["workspaces"],
    queryFn: getWorkspaces,
    enabled: !!user?.id,
  });

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Workspaces
          </h1>

          <p className="mt-2 text-slate-400">
            Organize teams, projects and collaboration.
          </p>
        </div>

        <button
          onClick={() =>
            setModalOpen(true)
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400"
        >
          <Plus size={18} />
          New Workspace
        </button>

      </div>

      {isLoading && (
        <div className="flex h-64 items-center justify-center">

          <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

        </div>
      )}

      {isError && (
        <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">
          Unable to load workspaces.
        </div>
      )}

      {!isLoading &&
        !isError &&
        workspaces.length === 0 && (

          <div className="mt-10 flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700">

            <FolderOpen
              size={42}
              className="text-slate-600"
            />

            <h2 className="mt-4 text-lg font-semibold">
              No workspaces yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create your first workspace to get started.
            </p>

          </div>

        )}

      {!isLoading &&
        !isError &&
        workspaces.length > 0 && (

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {workspaces.map(
              (workspace) => (
                <WorkspaceCard
                  key={workspace.id}
                  workspace={workspace}
                />
              )
            )}

          </div>

        )}

      <CreateWorkspaceModal
        open={modalOpen}
        onClose={() =>
          setModalOpen(false)
        }
      />
    </>
  );
}
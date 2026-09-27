"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  FolderKanban,
  Search,
  Calendar,
  Layers,
  ArrowRight,
  GitBranch,
} from "lucide-react";

import { getAllProjects } from "@/services/projectService";
import { useAuth } from "@/context/AuthContext";

export default function ProjectsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const {
    data: projects = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,
    enabled: !!user?.id,
  });

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      (project.description &&
        project.description.toLowerCase().includes(search.toLowerCase())) ||
      (project.workspace?.name &&
        project.workspace.name.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus =
      statusFilter === "ALL" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const activeCount = projects.filter(
    (p) => p.status === "ACTIVE" || p.status === "IN_PROGRESS"
  ).length;
  const completedCount = projects.filter(
    (p) => p.status === "COMPLETED"
  ).length;

  const getStatusBadge = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "IN_PROGRESS":
        return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
      case "ON_HOLD":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      default:
        return "bg-violet-500/10 text-violet-400 border border-violet-500/20";
    }
  };

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="mt-2 text-slate-400">
            Track and manage projects across all your workspaces.
          </p>
        </div>

        <Link
          href="/workspaces"
          className="flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400 transition"
        >
          <FolderKanban size={18} />
          View in Workspace
        </Link>
      </div>

      {/* Top Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-medium text-slate-400">Total Projects</p>
          <p className="mt-2 text-3xl font-bold text-white">
            {projects.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-medium text-slate-400">Active / In Progress</p>
          <p className="mt-2 text-3xl font-bold text-cyan-400">
            {activeCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-medium text-slate-400">Completed</p>
          <p className="mt-2 text-3xl font-bold text-emerald-400">
            {completedCount}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or workspaces..."
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["ALL", "ACTIVE", "IN_PROGRESS", "COMPLETED", "ON_HOLD"].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                statusFilter === tab
                  ? "bg-cyan-500 text-slate-950"
                  : "border border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              {tab.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {isLoading && (
        <div className="flex h-64 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
        </div>
      )}

      {isError && (
        <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">
          Unable to load projects.
        </div>
      )}

      {!isLoading && !isError && filteredProjects.length === 0 && (
        <div className="mt-10 flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 p-8 text-center">
          <FolderKanban size={42} className="text-slate-600" />
          <h2 className="mt-4 text-lg font-semibold">No projects found</h2>
          <p className="mt-2 text-sm text-slate-500">
            {search || statusFilter !== "ALL"
              ? "Try adjusting your search or status filter."
              : "Create a project inside any of your workspaces to see it here."}
          </p>
          <Link
            href="/workspaces"
            className="mt-6 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Go to Workspaces
          </Link>
        </div>
      )}

      {!isLoading && !isError && filteredProjects.length > 0 && (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:-translate-y-1 hover:border-slate-700"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-violet-500/10 p-2.5">
                    <FolderKanban size={20} className="text-violet-400" />
                  </div>
                  {project.workspace && (
                    <span className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs text-slate-400">
                      {project.workspace.name}
                    </span>
                  )}
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
                    project.status
                  )}`}
                >
                  {project.status || "ACTIVE"}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-cyan-400 transition">
                {project.name}
              </h3>

              <p className="mt-2 min-h-10 text-sm leading-5 text-slate-400 line-clamp-2">
                {project.description || "No description provided."}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                {project.deadline && (
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Calendar size={14} className="text-cyan-400" />
                    <span>
                      Due: {new Date(project.deadline).toLocaleDateString()}
                    </span>
                  </div>
                )}

                {project._count?.tasks !== undefined && (
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Layers size={14} className="text-violet-400" />
                    <span>{project._count.tasks} tasks</span>
                  </div>
                )}

                {project.githubRepo && (
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <GitBranch size={14} className="text-slate-400" />
                    <span>{project.githubOwner}/{project.githubRepo}</span>
                  </div>
                )}
              </div>

              <Link
                href={`/projects/${project.id}`}
                className="mt-5 flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
              >
                Open project
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

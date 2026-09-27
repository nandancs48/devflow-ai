import Link from "next/link";

import {
  FolderKanban,
  GitBranch,
  ArrowRight,
} from "lucide-react";

export default function ProjectCard({
  project,
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700">

      <div className="flex items-start justify-between">

        <div className="rounded-lg bg-violet-500/10 p-3">
          <FolderKanban
            size={21}
            className="text-violet-400"
          />
        </div>

        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          {project.status || "ACTIVE"}
        </span>

      </div>

      <h3 className="mt-4 font-semibold">
        {project.name}
      </h3>

      <p className="mt-2 min-h-10 text-sm text-slate-400">
        {project.description ||
          "No description provided."}
      </p>

      {project.githubRepo && (
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <GitBranch size={14} />

          {project.githubOwner}/
          {project.githubRepo}
        </div>
      )}

      <Link
        href={`/projects/${project.id}`}
        className="mt-5 flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
      >
        Open project
        <ArrowRight size={16} />
      </Link>

    </div>
  );
}
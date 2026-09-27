import Link from "next/link";

import {
  FolderOpen,
  ArrowRight,
} from "lucide-react";

export default function WorkspaceCard({
  workspace,
}) {
  return (
    <div
      className="
        group rounded-xl
        border border-slate-800
        bg-slate-900
        p-6
        transition
        hover:-translate-y-1
        hover:border-slate-700
      "
    >
      <div className="rounded-lg bg-cyan-500/10 p-3 w-fit">
        <FolderOpen
          size={22}
          className="text-cyan-400"
        />
      </div>

      <h2 className="mt-5 text-lg font-semibold">
        {workspace.name}
      </h2>

      <p className="mt-2 min-h-10 text-sm leading-5 text-slate-400">
        {workspace.description ||
          "No description provided."}
      </p>

      <Link
        href={`/workspaces/${workspace.id}`}
        className="
          mt-6 flex items-center gap-2
          text-sm font-medium
          text-cyan-400
          hover:text-cyan-300
        "
      >
        Open workspace

        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
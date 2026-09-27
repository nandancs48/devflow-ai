import Link from "next/link";
import { Workflow, ArrowLeft, LayoutDashboard, FolderOpen, FolderKanban } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-center">
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500 shadow-lg shadow-cyan-500/20">
          <Workflow size={24} className="text-slate-950" />
        </div>
        <span className="text-xl font-bold text-white">DevFlow AI</span>
      </div>

      {/* 404 Badge */}
      <div className="relative mb-6">
        <span className="text-8xl sm:text-9xl font-black text-slate-800 select-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-4 py-1 text-sm font-semibold text-cyan-400 backdrop-blur">
            Page Not Found
          </span>
        </div>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-white max-w-md">
        Lost in the flow?
      </h1>
      <p className="mt-2 text-sm text-slate-400 max-w-md leading-relaxed">
        The page you are looking for doesn't exist, may have been deleted, or the URL might have a typo.
      </p>

      {/* Quick Action Navigation */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/10"
        >
          <LayoutDashboard size={16} />
          Go to Dashboard
        </Link>

        <Link
          href="/workspaces"
          className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white transition"
        >
          <FolderOpen size={16} />
          Workspaces
        </Link>

        <Link
          href="/projects"
          className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white transition"
        >
          <FolderKanban size={16} />
          Projects
        </Link>
      </div>
    </div>
  );
}

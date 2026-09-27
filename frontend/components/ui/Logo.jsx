import { Workflow } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500">
        <Workflow
          size={22}
          className="text-slate-950"
        />
      </div>

      <div>
        <h1 className="text-xl font-bold text-white">
          DevFlow AI
        </h1>

        <p className="text-xs text-slate-400">
          Developer Collaboration Platform
        </p>
      </div>

    </div>
  );
}
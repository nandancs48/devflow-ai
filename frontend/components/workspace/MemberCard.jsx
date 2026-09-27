import { User } from "lucide-react";

export default function MemberCard({
  member,
  isOwner,
  workspaceId,
  onRemove,
}) {
  const user = member.user || member;

  const name =
    user.name ||
    user.email ||
    "Workspace Member";

  const initial =
    name.charAt(0).toUpperCase();

  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 font-semibold text-cyan-400">
        {initial || <User size={20} />}
      </div>

      <div className="min-w-0">
        <p className="truncate font-medium text-white">
          {user.name || "Member"}
        </p>

        <p className="truncate text-sm text-slate-400">
          {user.email || "No email"}
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2">

  {member.role && (

    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">

      {member.role}

    </span>

  )}

  {isOwner &&
    member.role !== "OWNER" && (

      <button

        onClick={() =>
          onRemove(
            user.id
          )
        }

        className="rounded-lg bg-red-500/10 px-3 py-1 text-xs text-red-400 hover:bg-red-500/20"

      >

        Remove

      </button>

  )}

</div>

    </div>
  );
}
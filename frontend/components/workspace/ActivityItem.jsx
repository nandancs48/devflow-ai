import {
  Activity,
} from "lucide-react";

export default function ActivityItem({
  activity,
}) {
  const date = activity.createdAt
    ? new Date(
        activity.createdAt
      ).toLocaleString()
    : "";

  return (
    <div className="flex gap-4 border-b border-slate-800 py-4 last:border-b-0">

      <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
        <Activity
          size={17}
          className="text-emerald-400"
        />
      </div>

      <div>
        <p className="text-sm text-slate-200">
          {activity.action ||
            activity.message ||
            "Activity recorded"}
        </p>

        {date && (
          <p className="mt-1 text-xs text-slate-500">
            {date}
          </p>
        )}
      </div>

    </div>
  );
}
"use client";

import {
  useDroppable,
} from "@dnd-kit/core";

import TaskCard from "./TaskCard";

export default function KanbanColumn({
  title,
  status,
  tasks,
  onTaskClick,
}) {
  const {
    setNodeRef,
    isOver,
  } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        min-h-[420px]
        min-w-0
        rounded-xl
        border
        p-4
        transition-colors
        ${
          isOver
            ? "border-cyan-500 bg-cyan-500/5"
            : "border-slate-800 bg-slate-900/60"
        }
      `}
    >

      <div className="flex items-center justify-between gap-3">

        <h3 className="whitespace-nowrap text-sm font-semibold text-slate-300">
          {title}
        </h3>

        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-800 px-2 text-xs text-slate-400">
          {tasks.length}
        </span>

      </div>

      <div className="mt-4 space-y-3">

        {tasks.length === 0 ? (

          <div className="rounded-lg border border-dashed border-slate-700 px-4 py-8 text-center text-xs text-slate-500">
            Drop tasks here
          </div>

        ) : (

          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={() =>
                onTaskClick(task)
              }
            />
          ))

        )}

      </div>

    </div>
  );
}
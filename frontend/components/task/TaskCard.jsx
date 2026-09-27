"use client";

import {
  CalendarDays,
  GripVertical,
} from "lucide-react";

import {
  useDraggable,
} from "@dnd-kit/core";

export default function TaskCard({
  task,
  onClick,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,

    data: {
      task,
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const priorityStyles = {
    HIGH: "bg-red-500/10 text-red-400",
    MEDIUM:
      "bg-yellow-500/10 text-yellow-400",
    LOW: "bg-emerald-500/10 text-emerald-400",
  };

  const assignedUser =
    task.assignedTo ||
    task.assignee ||
    null;

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={`
        min-w-0 cursor-pointer
        rounded-lg border
        border-slate-700
        bg-slate-900 p-4
        transition
        hover:border-slate-600
        ${
          isDragging
            ? "z-50 opacity-50"
            : ""
        }
      `}
    >

      {/* Header */}

      <div className="flex items-start justify-between gap-3">

        <h4 className="min-w-0 flex-1 break-words text-sm font-semibold leading-5 text-slate-100">
          {task.title}
        </h4>

        {/* Drag Handle */}

        <button
          type="button"
          {...listeners}
          {...attributes}
          onClick={(e) =>
            e.stopPropagation()
          }
          className="shrink-0 cursor-grab rounded-md p-1 text-slate-600 hover:bg-slate-800 hover:text-slate-300 active:cursor-grabbing"
          title="Drag task"
        >
          <GripVertical size={17} />
        </button>

      </div>

      {/* Description */}

      {task.description && (
        <p className="mt-2 line-clamp-2 break-words text-xs leading-5 text-slate-400">
          {task.description}
        </p>
      )}

      {/* Priority */}

      {task.priority && (
        <span
          className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
            priorityStyles[
              task.priority
            ] ||
            "bg-slate-800 text-slate-400"
          }`}
        >
          {task.priority}
        </span>
      )}

      {/* Assignee / Due Date */}

      {(assignedUser ||
        task.dueDate) && (

        <div className="mt-4 space-y-3 border-t border-slate-800 pt-3">

          {assignedUser && (
            <div className="flex min-w-0 items-center gap-2">

              {assignedUser.avatar ? (

                <img
                  src={assignedUser.avatar}
                  alt=""
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />

              ) : (

                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-[10px] font-semibold text-cyan-400">

                  {(
                    assignedUser.name ||
                    assignedUser.email ||
                    "U"
                  )
                    .charAt(0)
                    .toUpperCase()}

                </div>

              )}

              <div className="min-w-0">

                <p className="text-[10px] text-slate-600">
                  Assigned to
                </p>

                <p className="truncate text-xs text-slate-400">
                  {assignedUser.name ||
                    assignedUser.email}
                </p>

              </div>

            </div>
          )}

          {task.dueDate && (

            <div className="flex items-center gap-2 text-xs text-slate-500">

              <CalendarDays
                size={13}
                className="shrink-0"
              />

              {new Date(
                task.dueDate
              ).toLocaleDateString()}

            </div>

          )}

        </div>

      )}

    </div>
  );
}
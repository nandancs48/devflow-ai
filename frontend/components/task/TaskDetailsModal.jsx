"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  X,
  Save,
  Trash2,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  updateTask,
  deleteTask,
} from "@/services/taskService";

import {
  getWorkspaceMembers,
} from "@/services/workspaceService";

export default function TaskDetailsModal({
  task,
  open,
  onClose,
  projectId,
  workspaceId,
}) {
  const queryClient =
    useQueryClient();

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [status, setStatus] =
    useState("TODO");

  const [priority, setPriority] =
    useState("MEDIUM");

  const [assignedToId, setAssignedToId] =
    useState("");

  const [dueDate, setDueDate] =
    useState("");

  const [error, setError] =
    useState("");

  const {
    data: members = [],
  } = useQuery({
    queryKey: [
      "workspaceMembers",
      workspaceId,
    ],

    queryFn: () =>
      getWorkspaceMembers(
        workspaceId
      ),

    enabled:
      open &&
      Boolean(workspaceId),
  });

  useEffect(() => {
    if (!task) {
      return;
    }

    setTitle(
      task.title || ""
    );

    setStatus(
      task.status || "TODO"
    );

    setPriority(
      task.priority || "MEDIUM"
    );

    setAssignedToId(
      task.assignedToId ||
      task.assignedTo?.id ||
      ""
    );

    setDueDate(
      task.dueDate
        ? new Date(task.dueDate)
            .toISOString()
            .split("T")[0]
        : ""
    );

    setError("");

  }, [task]);

  const updateMutation =
    useMutation({
      mutationFn: updateTask,

      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: [
            "tasks",
            projectId,
          ],
        });

        queryClient.invalidateQueries({
          queryKey:[
              "productivity",
              projectId,
          ],
        });

        queryClient.invalidateQueries({
          queryKey: ["allTasks"],
        });

        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        });

        toast.success("Task updated");
        onClose();
      },

      onError: (error) => {
        setError(
          error.response?.data?.message ||
            "Unable to update task."
        );
      },
    });

  const deleteMutation =
    useMutation({
      mutationFn: deleteTask,

      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: [
            "tasks",
            projectId,
          ],
        });

        queryClient.invalidateQueries({
          queryKey:[
              "productivity",
              projectId,
          ],
        });

        queryClient.invalidateQueries({
          queryKey: ["allTasks"],
        });

        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        });

        toast.success("Task deleted");
        onClose();
      },

      onError: (error) => {
        setError(
          error.response?.data?.message ||
            "Unable to delete task."
        );
      },
    });

  if (!open || !task) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError(
        "Task title is required."
      );

      return;
    }

    setError("");

    updateMutation.mutate({
      taskId: task.id,

      data: {
        title,
        description,
        status,
        priority,
        assignedToId,
        dueDate,
      },
    });
  };

  const handleDelete = () => {
    const confirmed =
      window.confirm(
        `Delete "${task.title}"?`
      );

    if (!confirmed) {
      return;
    }

    deleteMutation.mutate(
      task.id
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">

        <div className="flex items-start justify-between border-b border-slate-800 px-6 py-5">

          <div>
            <h2 className="text-xl font-semibold">
              Task Details
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              View and update this task.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              rows={4}
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="REVIEW">Testing</option>
                <option value="DONE">Completed</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Priority
              </label>

              <select
                value={priority}
                onChange={(e) =>
                  setPriority(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
              >
                <option value="LOW">
                  Low
                </option>

                <option value="MEDIUM">
                  Medium
                </option>

                <option value="HIGH">
                  High
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Due Date
              </label>

              <input
                type="date"
                value={dueDate}
                onChange={(e) =>
                  setDueDate(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Assigned To
            </label>

            <select
              value={assignedToId}
              onChange={(e) =>
                setAssignedToId(
                  e.target.value
                )
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 outline-none focus:border-cyan-500"
            >

              <option value="">
                Unassigned
              </option>

              {members.map(
                (member) => (
                  <option
                    key={member.user.id}
                    value={member.user.id}
                  >
                    {member.user.name ||
                      member.user.email}
                  </option>
                )
              )}

            </select>
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:justify-between">

            <button
              type="button"
              onClick={handleDelete}
              disabled={
                deleteMutation.isPending
              }
              className="flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 disabled:opacity-50"
            >
              <Trash2 size={16} />

              {deleteMutation.isPending
                ? "Deleting..."
                : "Delete Task"}
            </button>

            <div className="flex gap-3">

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  updateMutation.isPending
                }
                className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
              >
                <Save size={16} />

                {updateMutation.isPending
                  ? "Saving..."
                  : "Save Changes"}
              </button>

            </div>

          </div>

        </form>

      </div>

    </div>
  );
}
"use client";

import { useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  X,
  Plus,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  createTask,
} from "@/services/taskService";

import {
  getWorkspaceMembers,
} from "@/services/workspaceService";

export default function CreateTaskModal({
  open,
  onClose,
  projectId,
  workspaceId,
}) {
  const queryClient = useQueryClient();

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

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
    isLoading: membersLoading,
  } = useQuery({
    queryKey: [
      "workspaceMembers",
      workspaceId,
    ],

    queryFn: () =>
      getWorkspaceMembers(workspaceId),

    enabled:
      open &&
      Boolean(workspaceId),
  });

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setAssignedToId("");
    setDueDate("");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const mutation = useMutation({
    mutationFn: createTask,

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

    toast.success(
      "Task created."
    );

      resetForm();
      onClose();
    },

    onError: (error) => {
      setError(
        error.response?.data?.message ||
          "Unable to create task."
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError(
        "Task title is required."
      );
      return;
    }

    setError("");

    mutation.mutate({
      title: title.trim(),

      description:
        description.trim() ||
        undefined,

      priority,

      projectId,

      assignedToId:
        assignedToId ||
        undefined,

      dueDate:
        dueDate ||
        undefined,
    });
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

          <div>

            <h2 className="text-xl font-semibold text-white">
              Create Task
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Add a task to this project.
            </p>

          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >

          {/* Title */}

          <div>

            <label className="mb-2 block text-sm font-medium text-slate-300">
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }
              placeholder="Build authentication API"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
            />

          </div>

          {/* Description */}

          <div>

            <label className="mb-2 block text-sm font-medium text-slate-300">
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
              placeholder="Describe the task..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
            />

          </div>

          {/* Priority + Due Date */}

          <div className="grid gap-4 sm:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Priority
              </label>

              <select
                value={priority}
                onChange={(e) =>
                  setPriority(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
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

              <label className="mb-2 block text-sm font-medium text-slate-300">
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
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
              />

            </div>

          </div>

          {/* Assignee */}

          <div>

            <label className="mb-2 block text-sm font-medium text-slate-300">
              Assign To
            </label>

            <select
              value={assignedToId}
              onChange={(e) =>
                setAssignedToId(
                  e.target.value
                )
              }
              disabled={membersLoading}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500 disabled:opacity-50"
            >

              <option value="">
                Unassigned
              </option>

              {members.map(
                (member) => (
                  <option
                    key={
                      member.user.id
                    }
                    value={
                      member.user.id
                    }
                  >
                    {member.user.name ||
                      member.user.email}
                  </option>
                )
              )}

            </select>

          </div>

          {/* Error */}

          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Buttons */}

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-5">

            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                mutation.isPending
              }
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />

              {mutation.isPending
                ? "Creating..."
                : "Create Task"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
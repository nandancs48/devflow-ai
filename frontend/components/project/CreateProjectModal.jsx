"use client";

import { X, Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
  createProject,
} from "@/services/projectService";

export default function CreateProjectModal({
  open,
  onClose,
  workspaceId,
}) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: createProject,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "projects",
          workspaceId,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });

      toast.success("Project created");

      reset();
      onClose();
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Unable to create project"
      );
    },
  });

  if (!open) {
    return null;
  }

  const onSubmit = (data) => {
    mutation.mutate({
      ...data,
      workspaceId,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">

      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-xl font-semibold">
              Create project
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Add a project to this workspace.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"
          >
            <X size={20} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-5"
        >

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Project name
            </label>

            <input
              {...register("name", {
                required:
                  "Project name is required",
              })}
              placeholder="Backend API"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-500"
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Description
            </label>

            <textarea
              {...register("description")}
              rows={3}
              placeholder="Describe the project..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Status
              </label>
              <select
                {...register("status")}
                defaultValue="ACTIVE"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none focus:border-cyan-500"
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="ON_HOLD">ON HOLD</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Deadline
              </label>
              <input
                type="date"
                {...register("deadline")}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
            >
              <Plus size={17} />

              {mutation.isPending
                ? "Creating..."
                : "Create project"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
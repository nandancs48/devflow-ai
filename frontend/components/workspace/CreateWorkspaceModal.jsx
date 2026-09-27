"use client";

import {
  X,
  Plus,
} from "lucide-react";

import {
  useForm,
} from "react-hook-form";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
  createWorkspace,
} from "@/services/workspaceService";

export default function CreateWorkspaceModal({
  open,
  onClose,
}) {
  const queryClient =
    useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm();

  const mutation = useMutation({
    mutationFn: createWorkspace,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["workspaces"],
      });

      toast.success(
        "Workspace created"
      );

      reset();
      onClose();
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Unable to create workspace"
      );
    },
  });

  if (!open) {
    return null;
  }

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">

      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-xl font-semibold">
              Create workspace
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Create a space for your team and projects.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-5"
        >

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Workspace name
            </label>

            <input
              {...register("name", {
                required:
                  "Workspace name is required",
              })}
              placeholder="Example: Hackathon Team"
              className="
                w-full rounded-lg
                border border-slate-700
                bg-slate-950
                px-4 py-3
                outline-none
                focus:border-cyan-500
              "
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Description
            </label>

            <textarea
              {...register(
                "description"
              )}
              rows={4}
              placeholder="What is this workspace for?"
              className="
                w-full resize-none rounded-lg
                border border-slate-700
                bg-slate-950
                px-4 py-3
                outline-none
                focus:border-cyan-500
              "
            />
          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                isSubmitting ||
                mutation.isPending
              }
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
            >
              <Plus size={17} />

              {mutation.isPending
                ? "Creating..."
                : "Create workspace"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
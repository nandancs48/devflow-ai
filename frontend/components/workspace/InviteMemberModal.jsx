"use client";

import { X, UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
  inviteWorkspaceMember,
} from "@/services/workspaceService";

export default function InviteMemberModal({
  open,
  onClose,
  workspaceId,
}) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
    },
  } = useForm();

  const mutation = useMutation({
    mutationFn: inviteWorkspaceMember,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "workspaceMembers",
          workspaceId,
        ],
      });

      toast.success(
        "Member added successfully"
      );

      reset();
      onClose();
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Unable to add member"
      );
    },
  });

  if (!open) {
    return null;
  }

  const onSubmit = (data) => {
    mutation.mutate({
      workspaceId,
      email: data.email,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">

        <div className="flex items-start justify-between">

          <div>
            <h2 className="text-xl font-semibold">
              Invite member
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Add an existing DevFlow user to this workspace.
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
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6"
        >

          <label className="mb-2 block text-sm font-medium text-slate-300">
            Email address
          </label>

          <input
            type="email"
            placeholder="developer@example.com"
            {...register("email", {
              required:
                "Email is required",

              pattern: {
                value:
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message:
                  "Enter a valid email address",
              },
            })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-cyan-500"
          />

          {errors.email && (
            <p className="mt-2 text-sm text-red-400">
              {errors.email.message}
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">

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
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <UserPlus size={17} />

              {mutation.isPending
                ? "Adding..."
                : "Add Member"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
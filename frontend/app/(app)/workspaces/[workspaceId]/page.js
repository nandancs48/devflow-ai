"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { useAuth } from "@/context/AuthContext";

import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  FolderKanban,
  Users,
  Activity,
} from "lucide-react";

import {
  getProjectsByWorkspace,
} from "@/services/projectService";

import {
  getWorkspaceById,
  getWorkspaceMembers,
  removeMember,
  deleteWorkspace,
} from "@/services/workspaceService";

import {
  getActivities,
} from "@/services/activityService";

import ActivityItem from "@/components/workspace/ActivityItem";
import MemberCard from "@/components/workspace/MemberCard";
import InviteMemberModal from "@/components/workspace/InviteMemberModal";
import EditWorkspaceModal from "@/components/workspace/EditWorkspaceModal";
import ProjectCard from "@/components/project/ProjectCard";
import CreateProjectModal from "@/components/project/CreateProjectModal";

export default function WorkspaceDetailsPage({
  params,
}) {
  const { workspaceId } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [editWorkspaceModalOpen, setEditWorkspaceModalOpen] = useState(false);

  const deleteWorkspaceMutation = useMutation({
    mutationFn: () => deleteWorkspace(workspaceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      toast.success("Workspace deleted successfully");
      router.push("/workspaces");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete workspace");
    },
  });

  const handleDeleteWorkspace = () => {
    if (confirm(`Are you sure you want to delete workspace "${workspace?.name}"? All projects, tasks, and data inside it will be permanently deleted.`)) {
      deleteWorkspaceMutation.mutate();
    }
  };

  const {
    data: workspace,
    isLoading: workspaceLoading,
  } = useQuery({
    queryKey: [
      "workspace",
      workspaceId,
    ],
    queryFn: () =>
      getWorkspaceById(workspaceId),
    enabled: !!workspaceId && !!user?.id,
  });

  const isOwner =
workspace?.ownerId ===
user?.id;

  const {
    data: projects = [],
    isLoading: projectsLoading,
    isError: projectsError,
  } = useQuery({
    queryKey: [
      "projects",
      workspaceId,
    ],
    queryFn: () =>
      getProjectsByWorkspace(
        workspaceId
      ),
    enabled: !!workspaceId && !!user?.id,
  });

  const {
    data: members = [],
    isLoading: membersLoading,
    isError: membersError,
  } = useQuery({
    queryKey: [
    "workspaceMembers",
    workspaceId,
  ],

  queryFn: () =>
    getWorkspaceMembers(workspaceId),
  enabled: !!workspaceId && !!user?.id,
});

const {
  data: activities = [],
  isLoading: activitiesLoading,
  isError: activitiesError,
} = useQuery({
  queryKey: ["activities"],
  queryFn: getActivities,
  enabled: !!user?.id,
});


const removeMutation =
useMutation({

  mutationFn:
  (userId) =>
    removeMember(
      workspaceId,
      userId
    ),

  onSuccess: () => {

    queryClient.invalidateQueries({

      queryKey: [
        "workspaceMembers",
        workspaceId,
      ],

    });

  },

});

  if (workspaceLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
      </div>
    );
  }

  if (!workspace) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-red-400">
        Workspace not found.
      </div>
    );
  }

  return (
    <>
      <Link
        href="/workspaces"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to workspaces
      </Link>

      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            {workspace.name}
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            {workspace.description ||
              "No description provided."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isOwner && (
            <>
              <button
                onClick={() => setEditWorkspaceModalOpen(true)}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition"
              >
                <Pencil size={16} />
                Edit Workspace
              </button>

              <button
                onClick={handleDeleteWorkspace}
                disabled={deleteWorkspaceMutation.isPending}
                className="flex items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/20 disabled:opacity-50 transition"
              >
                <Trash2 size={16} />
                {deleteWorkspaceMutation.isPending ? "Deleting..." : "Delete"}
              </button>
            </>
          )}

          <button
            onClick={() =>
              setProjectModalOpen(true)
            }
            className="flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400 transition"
          >
            <Plus size={18} />
            New Project
          </button>
        </div>

      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <FolderKanban className="text-violet-400" />

          <p className="mt-4 text-2xl font-bold">
            {projects.length}
          </p>

          <p className="text-sm text-slate-400">
            Projects
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <Users className="text-cyan-400" />

          <p className="mt-4 text-2xl font-bold">
            {members.length}
          </p>

          <p className="text-sm text-slate-400">
            Members
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <Activity className="text-emerald-400" />

            <p className="mt-4 text-2xl font-bold">
                {activities.length}
            </p>

          <p className="text-sm text-slate-400">
            Activities
          </p>
        </div>

      </div>

      <section className="mt-10">

        <div>
          <h2 className="text-xl font-semibold">
            Projects
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Projects belonging to this workspace.
          </p>
        </div>

        {projectsLoading && (
          <div className="mt-10 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
          </div>
        )}

        {projectsError && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">
            Unable to load projects.
          </div>
        )}

        {!projectsLoading &&
          !projectsError &&
          projects.length === 0 && (
            <div className="mt-6 rounded-xl border border-dashed border-slate-700 p-10 text-center">

              <FolderKanban
                size={38}
                className="mx-auto text-slate-600"
              />

              <h3 className="mt-4 font-semibold">
                No projects yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Create the first project in this workspace.
              </p>

            </div>
          )}

        {!projectsLoading &&
          projects.length > 0 && (
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

              {projects.map(
                (project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                  />
                )
              )}

            </div>
          )}

      </section>

      <section className="mt-10">

  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

    <div>
      <h2 className="text-xl font-semibold">
        Workspace Members
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        People who can collaborate in this workspace.
      </p>
    </div>

{isOwner && (
    <button
      onClick={() =>
        setInviteModalOpen(true)
      }
      className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:border-cyan-500 hover:text-cyan-400"
    >
      <Users size={17} />
      Invite Member
    </button>

)}

  </div>

  {membersLoading && (
    <div className="mt-8 flex justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
    </div>
  )}

  {membersError && (
    <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-400">
      Unable to load workspace members.
    </div>
  )}

  {!membersLoading &&
    !membersError &&
    members.length === 0 && (

      <div className="mt-6 rounded-xl border border-dashed border-slate-700 p-8 text-center">

        <Users
          size={36}
          className="mx-auto text-slate-600"
        />

        <p className="mt-3 text-sm text-slate-500">
          No workspace members yet.
        </p>

      </div>

    )}

  {!membersLoading &&
    !membersError &&
    members.length > 0 && (

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">

        {members.map((member) => (
          <MemberCard
  key={
    member.id ||
    member.userId
  }

  member={member}

  isOwner={isOwner}

  workspaceId={workspaceId}

  onRemove={(userId) => {

    if (

      confirm(

        "Remove this member?"

      )

    ) {

      removeMutation.mutate(
        userId
      );

    }

  }}
/>
        ))}

      </div>

    )}

</section>

<section className="mt-10">

  <div>
    <h2 className="text-xl font-semibold">
      Recent Activity
    </h2>

    <p className="mt-1 text-sm text-slate-400">
      Recent actions across your development workflow.
    </p>
  </div>

  <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 px-5">

    {activitiesLoading && (
      <div className="flex h-32 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
      </div>
    )}

    {activitiesError && (
      <p className="py-6 text-sm text-red-400">
        Unable to load activities.
      </p>
    )}

    {!activitiesLoading &&
      !activitiesError &&
      activities.length === 0 && (

        <div className="py-10 text-center">

          <Activity
            size={34}
            className="mx-auto text-slate-600"
          />

          <p className="mt-3 text-sm text-slate-500">
            No activity recorded yet.
          </p>

        </div>

      )}

    {!activitiesLoading &&
      !activitiesError &&
      activities
        .slice(0, 10)
        .map((activity) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
          />
        ))}

  </div>

</section>

      <CreateProjectModal
        open={projectModalOpen}
        onClose={() =>
          setProjectModalOpen(false)
        }
        workspaceId={workspaceId}
      />

      <InviteMemberModal
        open={inviteModalOpen}
        onClose={() =>
          setInviteModalOpen(false)
        }
        workspaceId={workspaceId}
      />

      <EditWorkspaceModal
        open={editWorkspaceModalOpen}
        onClose={() => setEditWorkspaceModalOpen(false)}
        workspace={workspace}
      />
    </>

    
  );
}
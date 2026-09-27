"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DndContext, closestCenter } from "@dnd-kit/core";
import ConnectGithubModal from "@/components/github/ConnectGithubModal";
import GithubDashboardModal from "@/components/github/GithubDashboardModal";
import ProductivityModal from "@/components/ai/ProductivityModal";
import EditProjectModal from "@/components/project/EditProjectModal";
import { useAuth } from "@/context/AuthContext";

import {
  ArrowLeft,
  FolderKanban,
  Users,
  Sparkles,
  GitBranch,
  Plus,
  Pencil,
  Trash2,
  Calendar,
} from "lucide-react";

import {
  getProjectById,
  deleteProject,
} from "@/services/projectService";

import {
  getTasksByProject,
  updateTaskStatus,
} from "@/services/taskService";

import KanbanColumn from "@/components/task/KanbanColumn";
import CreateTaskModal from "@/components/task/CreateTaskModal";
import TaskDetailsModal from "@/components/task/TaskDetailsModal";

export default function ProjectDetailsPage({
  params,
}) {
  const { projectId } = use(params);

  const { user } = useAuth();

  const queryClient = useQueryClient();

  const [
  taskModalOpen,
  setTaskModalOpen,
] = useState(false);

const [
  selectedTask,
  setSelectedTask,
] = useState(null);

const [
  githubModalOpen,
  setGithubModalOpen,
] = useState(false);


const [
  githubDashboardOpen,
  setGithubDashboardOpen,
] = useState(false);

const [
  productivityOpen,
  setProductivityOpen,
] = useState(false);

const [
  editProjectModalOpen,
  setEditProjectModalOpen,
] = useState(false);

const router = useRouter();

const deleteProjectMutation = useMutation({
  mutationFn: () => deleteProject(projectId),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["projects"],
    });
    queryClient.invalidateQueries({
      queryKey: ["projects", project?.workspaceId],
    });
    toast.success("Project deleted successfully");
    router.push(project?.workspaceId ? `/workspaces/${project.workspaceId}` : "/projects");
  },
  onError: (error) => {
    toast.error(
      error.response?.data?.message || "Failed to delete project"
    );
  },
});

const handleDeleteProject = () => {
  if (confirm(`Are you sure you want to delete project "${project?.name}"? All tasks inside will be permanently deleted.`)) {
    deleteProjectMutation.mutate();
  }
};

  // -----------------------------
  // Project QUERY
  // -----------------------------

  const {
    data: project,
    isLoading: projectLoading,
    isError: projectError,
  } = useQuery({
    queryKey: [
      "project",
      projectId,
    ],

    queryFn: () =>
      getProjectById(projectId),
    enabled: !!projectId && !!user?.id,
  });

  const isOwner =
  project?.workspace?.ownerId === user?.id;

  // -----------------------------
  // Tasks QUERY
  // -----------------------------

  const {
    data: tasks = [],
    isLoading: tasksLoading,
    isError: tasksError,
  } = useQuery({
    queryKey: [
      "tasks",
      projectId,
    ],

    queryFn: () =>
      getTasksByProject(projectId),
    enabled: !!projectId && !!user?.id,
  });

  // -----------------------------
  // Group Tasks
  // -----------------------------


  //STATUS MUTATION
  const statusMutation = useMutation({
  mutationFn: updateTaskStatus,

  onMutate: async ({
    taskId,
    status,
  }) => {
    await queryClient.cancelQueries({
      queryKey: [
        "tasks",
        projectId,
      ],
    });

    const previousTasks =
      queryClient.getQueryData([
        "tasks",
        projectId,
      ]);

    queryClient.setQueryData(
      [
        "tasks",
        projectId,
      ],
      (oldTasks = []) =>
        oldTasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status,
              }
            : task
        )
    );

    return {
      previousTasks,
    };
  },

  onError: (
    error,
    variables,
    context
  ) => {
    if (context?.previousTasks) {
      queryClient.setQueryData(
        [
          "tasks",
          projectId,
        ],
        context.previousTasks
      );
    }

    console.error(
      "Unable to update task status:",
      error
    );
  },

  onSettled: () => {
    queryClient.invalidateQueries({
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
  },
});

  const handleDragEnd = (event) => {
  const {
    active,
    over,
  } = event;

  if (!over) {
    return;
  }

  const task =
    active.data.current?.task;

  if (!task) {
    return;
  }

  const newStatus = over.id;

  if (
    task.status === newStatus
  ) {
    return;
  }

  statusMutation.mutate({
    taskId: task.id,
    status: newStatus,
  });
};


//GROUP TASKS
  const todoTasks = tasks.filter(
    (task) =>
      task.status === "TODO"
  );

  const inProgressTasks = tasks.filter(
    (task) =>
      task.status === "IN_PROGRESS"
  );

  const reviewTasks = tasks.filter(
    (task) =>
      task.status === "REVIEW" || task.status === "TESTING"
  );

  const doneTasks = tasks.filter(
    (task) =>
      task.status === "DONE"
  );

  // -----------------------------
  // Project Loading
  // -----------------------------

  if (projectLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
      </div>
    );
  }

  // -----------------------------
  // Project Error
  // -----------------------------

  if (
    projectError ||
    !project
  ) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-red-400">
        Unable to load project.
      </div>
    );
  }

  return (
    <>
      {/* Back */}

      <Link
        href={`/workspaces/${project.workspaceId}`}
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={17} />

        Back to workspace
      </Link>

      {/* Project Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-violet-500/10 p-3">
              <FolderKanban
                size={23}
                className="text-violet-400"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-bold">
                  {project.name}
                </h1>

                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-0.5 text-xs font-semibold text-violet-400">
                  {project.status || "ACTIVE"}
                </span>

                {project.deadline && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-3 py-0.5 text-xs font-medium text-slate-300">
                    <Calendar size={13} className="text-cyan-400" />
                    Due {new Date(project.deadline).toLocaleDateString()}
                  </span>
                )}
              </div>

              {project.workspace && (
                <p className="mt-1 text-sm text-slate-400">
                  Workspace: <span className="text-slate-300 font-medium">{project.workspace.name}</span>
                </p>
              )}
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-slate-400">
            {project.description ||
              "No description provided."}
          </p>
        </div>

        {isOwner && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setEditProjectModalOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-white transition"
            >
              <Pencil size={16} />
              Edit Project
            </button>

            <button
              onClick={handleDeleteProject}
              disabled={deleteProjectMutation.isPending}
              className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/20 disabled:opacity-50 transition"
            >
              <Trash2 size={16} />
              {deleteProjectMutation.isPending ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </div>

      {/* Project Information */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        {/* Team */}

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

          <Users
            size={20}
            className="text-cyan-400"
          />

          <p className="mt-4 font-semibold">
            Team
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Workspace members
          </p>

        </div>

        {/* GitHub */}

        <button
  type="button"
  onClick={() =>
    {
  if (
    project.githubOwner &&
    project.githubRepo
  ) {
    setGithubDashboardOpen(true);
  } else {
    setGithubModalOpen(true);
  }
}
  }
  className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-slate-700 hover:bg-slate-900/80"
>

  <GitBranch
    size={20}
    className="text-slate-300"
  />

  <p className="mt-4 font-semibold">
    GitHub
  </p>

  <p className="mt-1 truncate text-sm text-slate-500">

    {project.githubRepo
      ? `${project.githubOwner}/${project.githubRepo}`
      : "Connect repository"}

  </p>

  </button>

<button
  type="button"
  onClick={() =>
    setProductivityOpen(true)
  }
  className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-violet-500 hover:bg-slate-900/80"
>

        {/* AI */}

       
          <Sparkles
            size={20}
            className="text-violet-400"
          />

          <p className="mt-4 font-semibold">
            AI Insights
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Productivity analysis
          </p>

        

</button>

</div>

      {/* Task Board */}

      <section className="mt-10">

        {/* Board Header */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

  <div>

    <h2 className="text-xl font-semibold">
      Task Board
    </h2>

    <p className="mt-1 text-sm text-slate-400">
      Manage project tasks through the development workflow.
    </p>

  </div>

  <div className="flex items-center gap-2.5">
    <Link
      href="/ai"
      className="flex items-center justify-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-400 hover:bg-cyan-500/20 transition"
    >
      <Sparkles size={16} />
      AI Generate Tasks
    </Link>

    <button
      onClick={() =>
        setTaskModalOpen(true)
      }
      className="flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 cursor-pointer"
    >
      <Plus size={17} />
      New Task
    </button>
  </div>

</div>

        {/* Tasks Loading */}

        {tasksLoading && (

          <div className="flex h-64 items-center justify-center">

            <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

          </div>

        )}

        {/* Tasks Error */}

        {tasksError && (

          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">

            Unable to load project tasks.

          </div>

        )}

        {/* Kanban */}

        {!tasksLoading &&
          !tasksError && (

            <div className="mt-6 overflow-x-auto pb-4">

              <DndContext
  collisionDetection={closestCenter}
  onDragEnd={handleDragEnd}
>

  <div className="grid min-w-[1100px] grid-cols-4 gap-5">

    <KanbanColumn
      title="To Do"
      status="TODO"
      tasks={todoTasks}
      onTaskClick={setSelectedTask}
    />

    <KanbanColumn
      title="In Progress"
      status="IN_PROGRESS"
      tasks={inProgressTasks}
      onTaskClick={setSelectedTask}
    />

    <KanbanColumn
      title="Testing"
      status="REVIEW"
      tasks={reviewTasks}
      onTaskClick={setSelectedTask}
    />

    <KanbanColumn
      title="Completed"
      status="DONE"
      tasks={doneTasks}
      onTaskClick={setSelectedTask}
    />

  </div>

</DndContext>

            </div>

          )}

      </section>

<CreateTaskModal
  open={taskModalOpen}
  onClose={() =>
    setTaskModalOpen(false)
  }
  projectId={projectId}
  workspaceId={
    project.workspaceId
  }
/>

<TaskDetailsModal
  task={selectedTask}
  open={Boolean(selectedTask)}
  onClose={() =>
    setSelectedTask(null)
  }
  projectId={projectId}
  workspaceId={project.workspaceId}
/>

<ConnectGithubModal
  open={githubModalOpen}
  onClose={() =>
    setGithubModalOpen(false)
  }
  projectId={projectId}
/>

<GithubDashboardModal
  open={githubDashboardOpen}
  onClose={() =>
    setGithubDashboardOpen(false)
  }
  owner={project.githubOwner}
  repo={project.githubRepo}
  isOwner={isOwner}
  onChangeRepository={() => {
    setGithubDashboardOpen(false);
    setGithubModalOpen(true);
  }}
/>

<ProductivityModal
  open={productivityOpen}
  onClose={() =>
    setProductivityOpen(false)
  }
  projectId={projectId}
/>

<EditProjectModal
  open={editProjectModalOpen}
  onClose={() => setEditProjectModalOpen(false)}
  project={project}
/>
    </>
  );
}
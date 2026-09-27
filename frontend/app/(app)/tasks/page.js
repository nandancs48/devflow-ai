"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ListTodo,
  Search,
  Calendar,
  CheckCircle2,
  Circle,
  Filter,
  Layers,
  User,
} from "lucide-react";
import toast from "react-hot-toast";

import { getAllTasks, updateTaskStatus } from "@/services/taskService";
import TaskDetailsModal from "@/components/task/TaskDetailsModal";
import { useAuth } from "@/context/AuthContext";

export default function TasksPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [assignedFilter, setAssignedFilter] = useState("all"); // 'all' or 'me'
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [selectedTask, setSelectedTask] = useState(null);

  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: [
      "allTasks",
      { assigned: assignedFilter, status: statusFilter, priority: priorityFilter },
    ],
    queryFn: () =>
      getAllTasks({
        assigned: assignedFilter,
        status: statusFilter,
        priority: priorityFilter,
      }),
    enabled: !!user?.id,
  });

  const toggleStatusMutation = useMutation({
    mutationFn: ({ taskId, newStatus }) =>
      updateTaskStatus({ taskId, status: newStatus }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allTasks"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Task status updated");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to update status");
    },
  });

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description &&
        task.description.toLowerCase().includes(search.toLowerCase())) ||
      (task.project?.name &&
        task.project.name.toLowerCase().includes(search.toLowerCase()));

    return matchesSearch;
  });

  const completedCount = tasks.filter((t) => t.status === "DONE").length;
  const pendingCount = tasks.length - completedCount;

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "HIGH":
        return "bg-red-500/10 text-red-400 border border-red-500/20";
      case "MEDIUM":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      case "LOW":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      default:
        return "bg-slate-800 text-slate-400 border border-slate-700";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "DONE":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "IN_PROGRESS":
        return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
      case "REVIEW":
        return "bg-purple-500/10 text-purple-400 border border-purple-500/20";
      default:
        return "bg-slate-800 text-slate-300 border border-slate-700";
    }
  };

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tasks</h1>
          <p className="mt-2 text-slate-400">
            Track and complete development tasks across all projects.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 p-1">
          <button
            onClick={() => setAssignedFilter("me")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
              assignedFilter === "me"
                ? "bg-cyan-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Assigned to Me
          </button>
          <button
            onClick={() => setAssignedFilter("all")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
              assignedFilter === "all"
                ? "bg-cyan-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All Workspace Tasks
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-medium text-slate-400">Total Tasks</p>
          <p className="mt-2 text-3xl font-bold text-white">{tasks.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-medium text-slate-400">Pending Tasks</p>
          <p className="mt-2 text-3xl font-bold text-amber-400">{pendingCount}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-medium text-slate-400">Completed Tasks</p>
          <p className="mt-2 text-3xl font-bold text-emerald-400">{completedCount}</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks, descriptions, projects..."
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Filter size={14} />
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="REVIEW">Testing</option>
              <option value="DONE">Completed</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Priority:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Priorities</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      {isLoading && (
        <div className="flex h-64 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
        </div>
      )}

      {isError && (
        <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">
          Unable to load tasks.
        </div>
      )}

      {!isLoading && !isError && filteredTasks.length === 0 && (
        <div className="mt-10 flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 p-8 text-center">
          <ListTodo size={42} className="text-slate-600" />
          <h2 className="mt-4 text-lg font-semibold">No tasks found</h2>
          <p className="mt-2 text-sm text-slate-500">
            {search || statusFilter !== "ALL" || priorityFilter !== "ALL"
              ? "Try adjusting your filters or search query."
              : "No tasks created yet in your projects."}
          </p>
        </div>
      )}

      {!isLoading && !isError && filteredTasks.length > 0 && (
        <div className="mt-8 space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-slate-700 sm:flex-row sm:items-center sm:justify-between cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const newStatus = task.status === "DONE" ? "TODO" : "DONE";
                    toggleStatusMutation.mutate({ taskId: task.id, newStatus });
                  }}
                  className="mt-0.5 text-slate-500 hover:text-cyan-400 transition"
                >
                  {task.status === "DONE" ? (
                    <CheckCircle2 size={20} className="text-emerald-400" />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>

                <div>
                  <h3
                    className={`font-medium transition group-hover:text-cyan-400 ${
                      task.status === "DONE"
                        ? "line-through text-slate-500"
                        : "text-white"
                    }`}
                  >
                    {task.title}
                  </h3>

                  {task.description && (
                    <p className="mt-1 text-xs text-slate-400 line-clamp-1">
                      {task.description}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    {task.project && (
                      <span className="flex items-center gap-1 text-slate-400">
                        <Layers size={13} className="text-violet-400" />
                        {task.project.name}
                      </span>
                    )}

                    {task.dueDate && (
                      <span className="flex items-center gap-1 text-slate-400">
                        <Calendar size={13} className="text-cyan-400" />
                        Due {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getPriorityBadge(
                    task.priority
                  )}`}
                >
                  {task.priority}
                </span>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${getStatusBadge(
                    task.status
                  )}`}
                >
                  {task.status === "REVIEW" ? "TESTING" : task.status}
                </span>

                {task.assignedTo ? (
                  <div
                    title={`Assigned to ${task.assignedTo.name || task.assignedTo.email}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400"
                  >
                    {(task.assignedTo.name || task.assignedTo.email || "U")
                      .charAt(0)
                      .toUpperCase()}
                  </div>
                ) : (
                  <div
                    title="Unassigned"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-500"
                  >
                    <User size={14} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTask && (
        <TaskDetailsModal
          task={selectedTask}
          open={Boolean(selectedTask)}
          onClose={() => setSelectedTask(null)}
          projectId={selectedTask.projectId}
          workspaceId={selectedTask.project?.workspaceId}
        />
      )}
    </>
  );
}

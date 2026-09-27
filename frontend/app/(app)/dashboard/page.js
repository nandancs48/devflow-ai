"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  FolderOpen,
  FolderKanban,
  ListTodo,
  CheckCircle2,
  Activity,
  ArrowRight,
  TrendingUp,
  Clock,
  Plus,
  Users,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import StatCard from "@/components/dashboard/StatCard";
import { getDashboardSummary } from "@/services/dashboardService";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboardSummary,
    enabled: !!user?.id,
  });

  const metrics = data?.metrics || {
    totalWorkspaces: 0,
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completionRate: 0,
  };

  const projectProgress = data?.projectProgress || [];
  const statusDistribution = (data?.statusDistribution || []).filter(
    (item) => item.value > 0
  );
  const teamProductivity = data?.teamProductivity || [];
  const recentActivities = data?.recentActivities || [];

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="mt-2 text-slate-400">
            Real-time analytics and developer workflow overview.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/workspaces"
            className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
          >
            <Plus size={16} />
            New Workspace
          </Link>
          <Link
            href="/tasks"
            className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-white transition"
          >
            <ListTodo size={16} />
            View Tasks
          </Link>
        </div>
      </div>

      {isLoading && (
        <div className="flex h-64 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-red-400 mb-8">
          Unable to load dashboard data. Please make sure the backend is running.
        </div>
      )}

      {!isLoading && (
        <>
          {/* Metrics Grid */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Workspaces"
              value={String(metrics.totalWorkspaces)}
              description="Active collaborative workspaces"
              icon={FolderOpen}
            />

            <StatCard
              title="Projects"
              value={String(metrics.totalProjects)}
              description="Projects across workspaces"
              icon={FolderKanban}
            />

            <StatCard
              title="Pending Tasks"
              value={String(metrics.pendingTasks)}
              description={`${metrics.inProgressTasks} currently in progress`}
              icon={ListTodo}
            />

            <StatCard
              title="Completed Tasks"
              value={String(metrics.completedTasks)}
              description={`${metrics.completionRate}% completion rate`}
              icon={CheckCircle2}
            />
          </div>

          {/* Charts Row: Project Progress & Task Status Breakdown */}
          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            {/* Project Progress Bar Chart */}
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Project Progress
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Completed vs pending tasks across projects
                  </p>
                </div>
                <span className="flex items-center gap-1 text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                  <TrendingUp size={14} />
                  Live Sync
                </span>
              </div>

              {projectProgress.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800 text-center">
                  <FolderKanban size={36} className="text-slate-600" />
                  <p className="mt-3 text-sm text-slate-500">
                    No project data available yet.
                  </p>
                  <Link
                    href="/workspaces"
                    className="mt-2 text-xs font-medium text-cyan-400 hover:underline"
                  >
                    Create a project
                  </Link>
                </div>
              ) : (
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={projectProgress}
                      margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
                    >
                      <XAxis
                        dataKey="name"
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                      />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#020617",
                          borderColor: "#334155",
                          borderRadius: "0.75rem",
                          color: "#f8fafc",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="completed"
                        name="Completed"
                        fill="#10b981"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="pending"
                        name="Pending"
                        fill="#06b6d4"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>

            {/* Task Status Breakdown Donut Chart */}
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-lg font-semibold text-white">
                Task Status Breakdown
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Workflow stage distribution
              </p>

              {statusDistribution.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800 text-center mt-6">
                  <ListTodo size={36} className="text-slate-600" />
                  <p className="mt-3 text-sm text-slate-500">
                    No tasks recorded yet.
                  </p>
                </div>
              ) : (
                <div className="h-64 w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {statusDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#020617",
                          borderColor: "#334155",
                          borderRadius: "0.75rem",
                          color: "#f8fafc",
                          fontSize: "12px",
                        }}
                      />
                      <Legend
                        verticalAlign="bottom"
                        wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>
          </div>

          {/* Bottom Row: Team Productivity & Recent Activity */}
          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            {/* Team Productivity */}
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Team Productivity
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Task completion rates by assigned team member
                  </p>
                </div>
                <Users size={18} className="text-violet-400" />
              </div>

              {teamProductivity.length === 0 ? (
                <div className="flex h-48 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800 text-center">
                  <Users size={32} className="text-slate-600" />
                  <p className="mt-2 text-sm text-slate-500">
                    Assign tasks to team members to see individual completion rates.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {teamProductivity.map((member) => (
                    <div key={member.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">
                          {member.name}
                        </span>
                        <span className="text-slate-400">
                          {member.completed} / {member.total} completed ({member.rate}%)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                          style={{ width: `${member.rate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Recent Activity */}
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">
                  Recent Activity
                </h2>
                <Activity size={18} className="text-emerald-400" />
              </div>

              {recentActivities.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  Your latest workspace activity will appear here.
                </p>
              ) : (
                <div className="divide-y divide-slate-800/60">
                  {recentActivities.map((act) => (
                    <div key={act.id} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-sm text-slate-300">{act.action}</p>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Clock size={12} />
                        <span>{new Date(act.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </>
  );
}
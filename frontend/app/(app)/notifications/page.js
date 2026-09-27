"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
} from "@/services/notificationService";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  AlertTriangle,
  MessageSquare,
  CheckSquare,
  UserPlus,
  Info,
  Filter,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

export default function NotificationsPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState("all");
  const queryClient = useQueryClient();

  const { data: notifications = [], isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
    enabled: !!user?.id,
  });

  const markReadMutation = useMutation({
    mutationFn: markNotificationRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("Notification marked as read");
    },
  });

  const markAllMutation = useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("All notifications marked as read");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("Notification removed");
    },
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "unread") return !n.isRead;
    if (filter === "deadline") return n.type === "DEADLINE";
    if (filter === "messages") return n.type === "MESSAGE";
    if (filter === "tasks") return n.type === "TASK_ASSIGNED";
    return true;
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case "DEADLINE":
        return <AlertTriangle size={18} className="text-amber-400" />;
      case "MESSAGE":
        return <MessageSquare size={18} className="text-cyan-400" />;
      case "TASK_ASSIGNED":
        return <CheckSquare size={18} className="text-emerald-400" />;
      case "MEMBER_JOIN":
        return <UserPlus size={18} className="text-indigo-400" />;
      default:
        return <Info size={18} className="text-slate-400" />;
    }
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case "DEADLINE":
        return (
          <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-400 border border-amber-500/20">
            Deadline
          </span>
        );
      case "MESSAGE":
        return (
          <span className="rounded-md bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-400 border border-cyan-500/20">
            Chat
          </span>
        );
      case "TASK_ASSIGNED":
        return (
          <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
            Task
          </span>
        );
      case "MEMBER_JOIN":
        return (
          <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-400 border border-indigo-500/20">
            Team
          </span>
        );
      default:
        return (
          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-400 border border-slate-700">
            Update
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white">Notifications</h1>
            {unreadCount > 0 && (
              <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-xs font-semibold text-cyan-400 border border-cyan-500/30">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Stay updated with your tasks, workspace chats, and approaching deadlines.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={() => markAllMutation.mutate()}
            disabled={markAllMutation.isPending}
            className="flex items-center gap-2 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition shadow-sm w-fit"
          >
            <CheckCheck size={16} className="text-cyan-400" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-1 text-slate-400 text-xs mr-2 font-medium">
          <Filter size={14} /> Filter:
        </div>
        {[
          { id: "all", label: "All", count: notifications.length },
          { id: "unread", label: "Unread", count: unreadCount },
          {
            id: "deadline",
            label: "Deadlines",
            count: notifications.filter((n) => n.type === "DEADLINE").length,
          },
          {
            id: "tasks",
            label: "Tasks",
            count: notifications.filter((n) => n.type === "TASK_ASSIGNED").length,
          },
          {
            id: "messages",
            label: "Chat",
            count: notifications.filter((n) => n.type === "MESSAGE").length,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              filter === tab.id
                ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                : "text-slate-400 hover:bg-slate-800/80 hover:text-white border border-transparent"
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  filter === tab.id
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      {isLoading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-12 text-center text-slate-400">
          <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
          <p className="mt-3 text-sm">Loading notifications...</p>
        </div>
      ) : filteredNotifications.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800/80 text-slate-500 border border-slate-700/50">
            <Bell size={26} />
          </div>
          <h3 className="mt-4 text-base font-semibold text-white">No notifications</h3>
          <p className="mt-1 text-sm text-slate-500">
            {filter === "unread"
              ? "You're all caught up! No unread notifications."
              : "No notifications found in this category."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-start gap-4 rounded-xl border p-4 transition ${
                !notification.isRead
                  ? "border-cyan-500/30 bg-slate-900/90 shadow-sm shadow-cyan-500/5"
                  : "border-slate-800/80 bg-slate-900/40 opacity-80 hover:opacity-100 hover:border-slate-700"
              }`}
            >
              <div className="rounded-xl border border-slate-800 bg-slate-800/80 p-2.5 shrink-0">
                {getNotificationIcon(notification.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className={`text-sm font-semibold ${!notification.isRead ? "text-white" : "text-slate-300"}`}>
                    {notification.title}
                  </h4>
                  {getTypeBadge(notification.type)}
                  {!notification.isRead && (
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                  )}
                </div>

                <p className="mt-1 text-sm text-slate-300 break-words leading-relaxed">
                  {notification.message}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {new Date(notification.createdAt).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 self-start shrink-0">
                {!notification.isRead && (
                  <button
                    onClick={() => markReadMutation.mutate(notification.id)}
                    title="Mark as read"
                    className="rounded-lg p-2 text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-400 transition"
                  >
                    <Check size={16} />
                  </button>
                )}

                <button
                  onClick={() => deleteMutation.mutate(notification.id)}
                  title="Delete notification"
                  className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

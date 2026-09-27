"use client";

import Link from "next/link";
import { Check, Clock, AlertTriangle, MessageSquare, CheckSquare, UserPlus, Bell } from "lucide-react";
import { markNotificationRead, markAllNotificationsRead } from "@/services/notificationService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function NotificationDropdown({
  notifications = [],
  onClose,
}) {
  const queryClient = useQueryClient();

  const markReadMutation = useMutation({
    mutationFn: markNotificationRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const markAllMutation = useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("All marked as read");
    },
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getIcon = (type) => {
    switch (type) {
      case "DEADLINE":
        return <AlertTriangle size={15} className="text-amber-400 shrink-0" />;
      case "MESSAGE":
        return <MessageSquare size={15} className="text-cyan-400 shrink-0" />;
      case "TASK_ASSIGNED":
        return <CheckSquare size={15} className="text-emerald-400 shrink-0" />;
      case "MEMBER_JOIN":
        return <UserPlus size={15} className="text-indigo-400 shrink-0" />;
      default:
        return <Bell size={15} className="text-slate-400 shrink-0" />;
    }
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-xl border border-slate-800 bg-slate-900 shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 bg-slate-950/40">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-white text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-xs font-medium text-cyan-400">
              {unreadCount} new
            </span>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            onClick={() => markAllMutation.mutate()}
            disabled={markAllMutation.isPending}
            className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition"
          >
            <Check size={12} />
            Mark all read
          </button>
        )}
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
        {notifications.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            No notifications yet
          </div>
        ) : (
          notifications.slice(0, 10).map((notification) => (
            <div
              key={notification.id}
              onClick={() => {
                if (!notification.isRead) {
                  markReadMutation.mutate(notification.id);
                }
              }}
              className={`flex items-start gap-3 p-3.5 transition cursor-pointer hover:bg-slate-800/50 ${
                !notification.isRead ? "bg-cyan-500/5" : ""
              }`}
            >
              <div className="mt-0.5 rounded-lg bg-slate-800 p-1.5 border border-slate-700/50">
                {getIcon(notification.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <p className={`text-xs font-semibold truncate ${!notification.isRead ? "text-white" : "text-slate-300"}`}>
                    {notification.title}
                  </p>
                  <span className="text-[10px] text-slate-500 whitespace-nowrap">
                    {formatTime(notification.createdAt)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400 line-clamp-2">
                  {notification.message}
                </p>
              </div>

              {!notification.isRead && (
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
              )}
            </div>
          ))
        )}
      </div>

      <div className="border-t border-slate-800 p-2.5 bg-slate-950/40 text-center">
        <Link
          href="/notifications"
          onClick={onClose}
          className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition"
        >
          View all notifications &rarr;
        </Link>
      </div>
    </div>
  );
}
"use client";

import {
  useAuth,
} from "@/context/AuthContext";

import {
  Search,
  LogOut,
} from "lucide-react";

import { useState, useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import NotificationBell from "@/components/notification/NotificationBell";
import NotificationDropdown from "@/components/notification/NotificationDropdown";
import { getNotifications } from "@/services/notificationService";
import { getSocket } from "@/services/socket";
import toast from "react-hot-toast";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const dropdownRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
    enabled: !!user?.id,
    refetchInterval: user?.id ? 15000 : false,
  });

  // Socket notification listener
  useEffect(() => {
    if (!user?.id) return;
    const socket = getSocket();
    if (!socket) return;

    socket.emit("joinUser", user.id);

    const handleNotification = (data) => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast(data?.message || data?.title || "New notification", {
        icon: "🔔",
        style: {
          background: "#0f172a",
          color: "#f8fafc",
          border: "1px solid #1e293b",
        },
      });
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, [user?.id, queryClient]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setNotificationOpen(false);
      }
    };

    if (notificationOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notificationOpen]);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 backdrop-blur">
      <div className="relative hidden md:block">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
        />
        <input
          type="text"
          placeholder="Search projects, tasks..."
          className="
            w-80 rounded-lg
            border border-slate-800
            bg-slate-900
            py-2.5 pl-10 pr-4
            text-sm
            outline-none
            placeholder:text-slate-500
            focus:border-cyan-500
          "
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative" ref={dropdownRef}>
          <NotificationBell
            unreadCount={unreadCount}
            onClick={() => setNotificationOpen(!notificationOpen)}
          />

          {notificationOpen && (
            <NotificationDropdown
              notifications={notifications}
              onClose={() => setNotificationOpen(false)}
            />
          )}
        </div>

        <div className="mx-2 h-8 w-px bg-slate-800" />

        <div
          title={user?.name ? `${user.name} (${user.email || ""})` : "User Profile"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500 font-bold text-slate-950 cursor-pointer shadow-sm transition hover:opacity-90"
        >
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>

        <button
          onClick={logout}
          title="Logout"
          className="
            rounded-lg p-2.5
            text-slate-400
            transition
            hover:bg-red-500/10
            hover:text-red-400
          "
        >
          <LogOut size={19} />
        </button>

      </div>

    </header>
  );
}
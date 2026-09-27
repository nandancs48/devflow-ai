"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { updateUserProfile } from "@/services/authService";
import { useMutation } from "@tanstack/react-query";
import {
  Settings,
  User,
  Shield,
  Bell,
  Cpu,
  Database,
  Radio,
  CheckCircle2,
  Save,
  LogOut,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { user, login, logout } = useAuth();

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [notificationsSound, setNotificationsSound] = useState(true);
  const [autoScrollChat, setAutoScrollChat] = useState(true);

  useEffect(() => {
    if (user?.name) setName(user.name);
    if (user?.avatar) setAvatar(user.avatar);
  }, [user]);

  const updateMutation = useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (updatedUser) => {
      login(localStorage.getItem("token"), updatedUser);
      toast.success("Profile settings updated successfully!");
    },
    onError: () => toast.error("Failed to update profile"),
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    updateMutation.mutate({ name: name.trim(), avatar: avatar.trim() });
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Settings size={24} className="text-cyan-400" />
          Settings & Preferences
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your developer profile, platform preferences, and view system status.
        </p>
      </div>

      {/* Profile Section */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
          <User size={18} className="text-cyan-400" />
          <h2 className="text-base font-semibold text-white">Profile Information</h2>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-500 font-bold text-2xl text-slate-950 shadow-lg shadow-cyan-500/20 shrink-0">
              {name ? name.charAt(0).toUpperCase() : "U"}
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Email Address (Read-only)</label>
                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition shadow-md shadow-cyan-500/10 disabled:opacity-50 cursor-pointer"
            >
              <Save size={16} />
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>

      {/* Platform & Service Status */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
          <Cpu size={18} className="text-cyan-400" />
          <h2 className="text-base font-semibold text-white">System & Connected Engines</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Database size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">PostgreSQL Database</p>
                <p className="text-[11px] text-slate-400">Prisma ORM & Cascade Rules</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              <CheckCircle2 size={12} /> Connected
            </span>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Radio size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Socket.io Realtime Mesh</p>
                <p className="text-[11px] text-slate-400">WebSocket / Polling Dual-Mode</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
              <CheckCircle2 size={12} /> Active
            </span>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Gemini 2.5 Flash</p>
                <p className="text-[11px] text-slate-400">AI Task & Bug Intelligence</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full">
              <CheckCircle2 size={12} /> Ready
            </span>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Shield size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">JWT Authentication</p>
                <p className="text-[11px] text-slate-400">Session Guard & Auto-Refresh</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
              <CheckCircle2 size={12} /> Secured
            </span>
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
          <Bell size={18} className="text-cyan-400" />
          <h2 className="text-base font-semibold text-white">Notification Preferences</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white">Sound Alerts</p>
              <p className="text-[11px] text-slate-400">Play audio cue on task assignment and deadline reminders</p>
            </div>
            <input
              type="checkbox"
              checked={notificationsSound}
              onChange={(e) => setNotificationsSound(e.target.checked)}
              className="h-4 w-4 accent-cyan-500 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white">Auto-Scroll Chat</p>
              <p className="text-[11px] text-slate-400">Automatically scroll to bottom when new messages arrive</p>
            </div>
            <input
              type="checkbox"
              checked={autoScrollChat}
              onChange={(e) => setAutoScrollChat(e.target.checked)}
              className="h-4 w-4 accent-cyan-500 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Sign Out Action */}
      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-red-400">Sign Out</h3>
          <p className="text-xs text-slate-400 mt-0.5">End your current session on this browser.</p>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/20 transition cursor-pointer"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </div>
  );
}

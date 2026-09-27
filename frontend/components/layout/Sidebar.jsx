"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  FolderKanban,
  FolderOpen,
  ListTodo,
  MessageSquare,
  Bot,
  Bell,
  GitBranch,
  Settings,
  Workflow,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Workspaces",
    href: "/workspaces",
    icon: FolderOpen,
  },
  {
    name: "Projects",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    name: "Tasks",
    href: "/tasks",
    icon: ListTodo,
  },
  {
    name: "Chat",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    name: "AI Center",
    href: "/ai",
    icon: Bot,
  },
  {
    name: "GitHub",
    href: "/github",
    icon: GitBranch,
  },
  {
    name: "Notifications",
    href: "/notifications",
    icon: Bell,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-800 bg-slate-950 lg:flex lg:flex-col">

      <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500">
          <Workflow
            size={22}
            className="text-slate-950"
          />
        </div>

        <div>
          <h1 className="font-bold text-white">
            DevFlow AI
          </h1>

          <p className="text-xs text-slate-500">
            Developer Workspace
          </p>
        </div>

      </div>

      <nav className="flex-1 space-y-1 p-4">

        {menuItems.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3
                rounded-lg px-4 py-3
                text-sm font-medium
                transition
                ${
                  active
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }
              `}
            >
              <Icon size={19} />

              {item.name}
            </Link>
          );
        })}

      </nav>

      <div className="border-t border-slate-800 p-4">
        <Link
          href="/settings"
          className={`
            flex w-full items-center gap-3
            rounded-lg px-4 py-3
            text-sm font-medium
            transition
            ${
              pathname === "/settings"
                ? "bg-cyan-500/10 text-cyan-400"
                : "text-slate-400 hover:bg-slate-900 hover:text-white"
            }
          `}
        >
          <Settings size={19} />
          Settings
        </Link>
      </div>

    </aside>
  );
}
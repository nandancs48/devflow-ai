"use client";

import { useState } from "react";

import {
  Bell,
} from "lucide-react";

export default function NotificationBell({

  unreadCount,

  onClick,

}) {

  return (

    <button

      onClick={onClick}

      className="relative rounded-lg border border-slate-700 p-2 hover:border-cyan-500"

    >

      <Bell size={20} />

      {unreadCount > 0 && (

        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">

          {unreadCount}

        </span>

      )}

    </button>

  );

}
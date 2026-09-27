"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

export default function AppLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-950">
        <Sidebar />

        <div className="lg:ml-64">
          <Navbar />

          <main className="p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
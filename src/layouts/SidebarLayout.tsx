// src/layouts/SidebarLayout.tsx
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/shared/Sidebar";

export default function SidebarLayout() {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-64 shrink-0">
        <Sidebar />
      </aside>
      <main className="flex-1 p-6 ml-12">{/* account for fixed sidebar */}
        <Outlet />
      </main>
    </div>
  );
}

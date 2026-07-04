import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Menu } from "lucide-react";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-gym-bg">
      <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main
        className="flex-1 transition-all duration-300 overflow-auto"
        style={{ marginLeft: collapsed ? 70 : 256 }}
      >
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-gym-secondary border-b border-gym-red/20 h-16 flex items-center px-6 gap-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gym-muted hover:text-white transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-white font-semibold">Admin Panel</h1>
          <div className="ml-auto flex items-center gap-3">
            <div className="w-8 h-8 bg-gym-red rounded-full flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
          </div>
        </header>

        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

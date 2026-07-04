import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Dumbbell,
  PlusCircle,
  Users,
  UserCheck,
  BarChart3,
  UserCircle,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ClipboardPlus,
  FileSpreadsheet,
  Settings2,
  ListChecks,
  BadgeIndianRupee
} from "lucide-react";
import { Label } from "recharts";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/admin" },
  { label: "Equipment Inventory", icon: Dumbbell, to: "/admin/equipment" },
  { label: "Add Equipment", icon: PlusCircle, to: "/admin/add-equipment" },
  { label: "Members", icon: Users, to: "/admin/members" },
  { label: "Add Plan", icon: ClipboardPlus, to: "/admin/add-plan" },
  { label: "Manage Plans", icon: ListChecks, to: "/admin/plans"},
  { label: "Coaches", icon: UserCheck, to: "/admin/coaches" },
  { label: "Add Coach", icon: PlusCircle, to: "/admin/add-coach" },
  { label: "Sales Report", icon: BarChart3, to: "/admin/sales" },
  { label: "Admin Profile", icon: UserCircle, to: "/admin/profile" },
];

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

const handleLogout = () => {

  // Remove Admin Data
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");

  // Remove Navbar Login Data
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("name");
  localStorage.removeItem("email");
  localStorage.removeItem("profileImage");

  sessionStorage.clear();

  window.location.href = "/";
};

export default function AdminSidebar({ collapsed, onToggle }: Props) {
  const location = useLocation();

  return (
    <motion.aside
      animate={{ width: collapsed ? 70 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-full z-40 bg-gym-secondary border-r border-gym-red/20 flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gym-red/20 h-16">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-gym-red rounded flex items-center justify-center shrink-0">
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg whitespace-nowrap">
              Fit<span className="text-gym-red">Maker</span>
            </span>
          </motion.div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-gym-red rounded flex items-center justify-center mx-auto">
            <Dumbbell className="w-4 h-4 text-white" />
          </div>
        )}
        {!collapsed && (
          <button onClick={onToggle} className="text-gym-muted hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {collapsed && (
        <button
          onClick={onToggle}
          className="flex items-center justify-center py-3 text-gym-muted hover:text-gym-red transition-colors border-b border-gym-red/10"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Menu */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-200 group mb-1 ${
                isActive
                  ? "bg-gym-red text-white shadow-red-glow"
                  : "text-gym-muted hover:bg-gym-card hover:text-white"
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${isActive ? "text-white" : "group-hover:text-gym-red"}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="text-sm font-medium whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!collapsed && isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gym-red/20">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-gym-muted hover:bg-red-900/30 hover:text-gym-red transition-all w-full"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-medium whitespace-nowrap"
            >
              Logout
            </motion.span>
          )}
        </button>
      </div>
    </motion.aside>
  );
}

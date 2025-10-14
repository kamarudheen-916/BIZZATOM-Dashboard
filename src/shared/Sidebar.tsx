// src/shared/Sidebar.tsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
// import companyLogo from "@/assets/logo-white.png";
import {
  LayoutDashboard,
  Users as UsersIcon,
  Store,
  Shield,
  Bell,
  Heart,
  Folder,
//   LogIn,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { PATHS } from "@/config/paths";
import { logout } from "@/store/authSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store";


type MenuItem = {
  id: string;
  label: string;
  to: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};


const menuItems: MenuItem[] = [
  { id: "dashboard",   label: "Dashboard",          to: PATHS.dashboard,     icon: LayoutDashboard },
  { id: "users",       label: "User Management",    to: PATHS.users,         icon: UsersIcon },
  { id: "vendors",     label: "Vendor Management",  to: PATHS.vendors,       icon: Store },
  { id: "pendingApprovals",     label: "Pending Approvals",  to: PATHS.pendingApprovals,       icon: Store },
  { id: "categories",  label: "Categories",         to: PATHS.categories,    icon: Folder },
  { id: "admins",      label: "Admin Management",   to: PATHS.admins,        icon: Shield },
  { id: "notifications", label: "Notifications",    to: PATHS.notifications, icon: Bell },
  { id: "loyalty",     label: "Loyalty Settings",   to: PATHS.loyalty,       icon: Heart },
];


export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const dispatch = useDispatch<AppDispatch>();

  const handleLogout = async () => {
     await dispatch(logout());
  };

  const itemBase =
    "w-full flex items-center px-3 py-3 mb-2 rounded-xl transition-all duration-200 group";
  const itemInactive =
    "text-gray-600 hover:bg-orange-50 hover:text-orange-600";
  const itemActive =
    "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg";

  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transition-transform duration-300 ease-in-out flex flex-col ${
        isOpen ? "translate-x-0" : "-translate-x-44"
      }`}
    >
      {/* Top brand bar */}
      <div className="flex items-center justify-between h-16 px-6 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-orange-600 font-bold text-lg">B</span>
          </div>
          {isOpen && (
            // <img
            //       src={`${companyLogo}`}
            //       alt="Company"
            //       className="h-16 w-auto object-contain"
            //     />
            <span className="text-white font-bold text-lg">Bizzatom</span>
          )}
        </div>
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menu - with flex-1 to take remaining space */}
      <nav className="mt-6 px-4 flex-1 overflow-y-auto">
        {menuItems.map(({ id, label, to, icon: Icon }) => (
          <NavLink
            key={id}
            to={to}
            className={({ isActive }) =>
              `${itemBase} ${isActive ? itemActive : itemInactive}`
            }
            end
          >
            <Icon size={20} className={`${isOpen ? "mr-3" : "mx-auto"}`} />
            {isOpen && <span className="font-medium text-sm">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout Button - Fixed at bottom */}
      <div className="px-4 py-4 border-t border-orange-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-3 rounded-xl transition-all duration-200 text-gray-600 hover:bg-orange-50 hover:text-orange-600 group"
        >
          <LogOut size={20} className={`${isOpen ? "mr-3" : "mx-auto"}`} />
          {isOpen && <span className="font-medium text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );
}

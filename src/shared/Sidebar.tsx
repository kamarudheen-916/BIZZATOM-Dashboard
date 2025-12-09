// src/layouts/Sidebar.tsx

import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users as UsersIcon,
  Store,
  Shield,
  Bell,
  Heart,
  Folder,
  LogOut,
  Menu,
  X,
  ClipboardCheck,
  Settings,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  ChevronRight,
  UserCog, // ✅ Icon for Role Management
} from "lucide-react";
import { PATHS } from "@/config/paths";
import { logout } from "@/store/authSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store";
import { usePermissions } from "@/contexts/PermissionContext";
import toast from "react-hot-toast";

type MenuItem = {
  id: string;
  label: string;
  to: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  permission: string;
};

type MenuItemWithChildren = {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  permission: string;
  children: MenuItem[];
};

// ✅ UPDATED: Removed Loyalty and Roles from main menu
const menuItems: MenuItem[] = [
  { 
    id: "dashboard", 
    label: "Dashboard", 
    to: PATHS.dashboard, 
    icon: LayoutDashboard,
    permission: "dashboard.view"
  },
  { 
    id: "users", 
    label: "User Management", 
    to: PATHS.users, 
    icon: UsersIcon,
    permission: "users.view"
  },
  { 
    id: "vendors", 
    label: "Vendor Management", 
    to: PATHS.vendors, 
    icon: Store,
    permission: "vendors.view"
  },
  { 
    id: "pendingApprovals", 
    label: "Pending Approvals", 
    to: PATHS.pendingApprovals, 
    icon: ClipboardCheck,
    permission: "approvals.view"
  },
  { 
    id: "categories", 
    label: "Categories", 
    to: PATHS.categories, 
    icon: Folder,
    permission: "categories.view"
  },
  { 
    id: "leads", 
    label: "Lead Management", 
    to: PATHS.leads, 
    icon: Phone,
    permission: "leads.view"
  },
  { 
    id: "admins", 
    label: "Admin Management", 
    to: PATHS.admins, 
    icon: Shield,
    permission: "admins.view"
  },
  { 
    id: "notifications", 
    label: "Notifications", 
    to: PATHS.notifications, 
    icon: Bell,
    permission: "notifications.view"
  },
];

// ✅ UPDATED: Settings menu with all settings children
const settingsMenu: MenuItemWithChildren = {
  id: "settings",
  label: "Settings",
  icon: Settings,
  permission: "admin.manage_settings", // Parent permission
  children: [
    {
      id: "location-pricing",
      label: "Location Pricing",
      to: "/settings/pricing/location",
      icon: MapPin,
      permission: "admin.manage_settings",
    },
    {
      id: "time-slot-pricing",
      label: "Peak Time Pricing",
      to: "/settings/pricing/time-slots",
      icon: Clock,
      permission: "admin.manage_settings",
    },
    {
      id: "loyalty",
      label: "Loyalty Settings",
      to: PATHS.loyalty,
      icon: Heart,
      permission: "loyalty.view",
    },
    {
      id: "roles",
      label: "Role Management",
      to: PATHS.roles || "/roles",
      icon: UserCog,
      permission: "roles.view",
    },
  ],
};

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [settingsExpanded, setSettingsExpanded] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { hasPermission, clearPermissions, user } = usePermissions();

  const handleLogout = async () => {
    try {
      await dispatch(logout());
      clearPermissions();
      navigate(PATHS.login || "/login");
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  // Filter menu items based on permissions
  const visibleMenuItems = menuItems.filter((item) => hasPermission(item.permission));
  
  // Check if user has access to settings menu (parent or any child)
  const hasSettingsAccess = 
    hasPermission(settingsMenu.permission) || 
    settingsMenu.children.some(child => hasPermission(child.permission));
  
  // Filter settings children based on permissions
  const visibleSettingsChildren = settingsMenu.children.filter((item) => 
    hasPermission(item.permission)
  );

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
          {isOpen && <span className="text-white font-bold text-lg">Bizzatom</span>}
        </div>
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* User info */}
      {isOpen && user && (
        <div className="px-4 py-3 border-b border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-medium">
              {user.first_name?.[0]}{user.last_name?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.first_name} {user.last_name}
              </p>
              <p className="text-xs text-gray-500 truncate">{user.role_name}</p>
            </div>
          </div>
        </div>
      )}

      {/* Menu */}
      <nav className="mt-6 px-4 flex-1 overflow-y-auto">
        {visibleMenuItems.length === 0 && !hasSettingsAccess ? (
          <div className="text-center text-gray-500 text-sm py-4">
            No accessible pages
          </div>
        ) : (
          <>
            {/* Regular menu items */}
            {visibleMenuItems.map(({ id, label, to, icon: Icon }) => (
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

            {/* ✅ Settings Menu with Collapsible Children */}
            {hasSettingsAccess && visibleSettingsChildren.length > 0 && (
              <div className="mb-2">
                {/* Settings Parent Button */}
                <button
                  onClick={() => setSettingsExpanded(!settingsExpanded)}
                  className={`${itemBase} ${itemInactive}`}
                >
                  <settingsMenu.icon 
                    size={20} 
                    className={`${isOpen ? "mr-3" : "mx-auto"}`} 
                  />
                  {isOpen && (
                    <>
                      <span className="font-medium text-sm flex-1 text-left">
                        {settingsMenu.label}
                      </span>
                      {settingsExpanded ? (
                        <ChevronDown size={16} className="text-gray-400" />
                      ) : (
                        <ChevronRight size={16} className="text-gray-400" />
                      )}
                    </>
                  )}
                </button>

                {/* Settings Children - Only show when expanded and sidebar is open */}
                {isOpen && settingsExpanded && (
                  <div className="ml-4 mt-1 space-y-1">
                    {visibleSettingsChildren.map(({ id, label, to, icon: Icon }) => (
                      <NavLink
                        key={id}
                        to={to}
                        className={({ isActive }) =>
                          `flex items-center px-3 py-2 rounded-lg transition-all duration-200 ${
                            isActive
                              ? "bg-orange-100 text-orange-600"
                              : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                          }`
                        }
                      >
                        <Icon size={18} className="mr-3" />
                        <span className="font-medium text-sm">{label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </nav>

      {/* Logout Button */}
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

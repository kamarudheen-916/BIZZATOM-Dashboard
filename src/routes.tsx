// src/routes.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import SidebarLayout from "@/layouts/SidebarLayout";
import { PATHS } from "./config/paths";

// Pages
import Login from "./pages/auth/login";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { Users } from "./pages/users/Users";
import { Vendors } from "./pages/vendors/Vendors";
import { Notifications } from "./pages/notifications/Notifications";
import { LoyaltySettings } from "./pages/loyalty/LoyaltySettings";
import { Categories } from "./pages/category/Categories";
import { Admins } from "./pages/admins/Admins";
import { PendingApprovals } from "./pages/vendors/PendingApprovals";
import { VendorDetails } from "./pages/vendors/VendorDetails";
import { RoleManagement } from "./pages/roles/RoleManagement"; // ✅ Add Role Management page

import { useEffect } from "react";
import { initAuth } from "./store/authSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store";
import { LeadsPage } from "./pages/Leads/Leads";
import { LocationPricingSettings } from "./pages/settings/LocationPricingSettings";
import { TimeSlotPricingSettings } from "./pages/settings/TimeSlotPricingSettings";

export default function AppRoutes() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(initAuth());
  }, [dispatch]);

  return (
    <Routes>
      {/* Public */}
      <Route path={PATHS.login} element={<Login />} />

      {/* Protected - Base authentication check */}
      <Route element={<ProtectedRoute />}>
        <Route element={<SidebarLayout />}>
          <Route path="/" element={<Navigate to={PATHS.dashboard} replace />} />

          {/* ✅ Each route now checks specific permissions */}
          <Route
            path={PATHS.dashboard}
            element={
              <ProtectedRoute permission="dashboard.view">
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.users}
            element={
              <ProtectedRoute permission="users.view">
                <Users />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.vendors}
            element={
              <ProtectedRoute permission="vendors.view">
                <Vendors />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.vendorDetails}
            element={
              <ProtectedRoute permission="vendors.view_details">
                <VendorDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.pendingApprovals}
            element={
              <ProtectedRoute permission="approvals.view">
                <PendingApprovals />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.notifications}
            element={
              <ProtectedRoute permission="notifications.view">
                <Notifications />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.loyalty}
            element={
              <ProtectedRoute permission="loyalty.view">
                <LoyaltySettings />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.admins}
            element={
              <ProtectedRoute permission="admins.view">
                <Admins />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.categories}
            element={
              <ProtectedRoute permission="categories.view">
                <Categories />
              </ProtectedRoute>
            }
          />

             {/* ✅ NEW LEADS ROUTE */}
          <Route
            path={PATHS.leads}
            element={
              <ProtectedRoute permission="leads.view">
                <LeadsPage />
              </ProtectedRoute>
            }
          />

          {/* ✅ New Role Management Route */}
          <Route
            path="/roles"
            element={
              <ProtectedRoute permission="roles.view">
                <RoleManagement />
              </ProtectedRoute>
            }
          />

           {/* ✅ NEW: Pricing Management Routes */}
          <Route
            path="/settings/pricing/location"
            element={
              <ProtectedRoute permission="admin.manage_settings">
                <LocationPricingSettings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings/pricing/time-slots"
            element={
              <ProtectedRoute permission="admin.manage_settings">
                <TimeSlotPricingSettings />
              </ProtectedRoute>
            }
          />
        </Route>
      </Route>
      
      {/* 404 */}
      <Route path="*" element={<Navigate to={PATHS.dashboard} replace />} />
    </Routes>
  );
}

// src/routes.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import SidebarLayout from "@/layouts/SidebarLayout";
import { PATHS } from "./config/paths";

// Pages (lazy recommended)
import Login from "./pages/auth/login";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { Users } from "./pages/users/Users";
import { Vendors } from "./pages/vendors/Vendors";
import { Notifications } from "./pages/notifications/Notifications";
import { LoyaltySettings } from "./pages/loyalty/LoyaltySettings";
import { Categories } from "./pages/category/Categories";
import { Admins } from "./pages/admins/Admins";
import { useEffect } from "react";
import { initAuth } from "./store/authSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store";
import { PendingApprovals } from "./pages/vendors/PendingApprovals";
import { VendorDetails } from "./pages/vendors/VendorDetails";

export default function AppRoutes() {
const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
  dispatch(initAuth());
}, [dispatch]);

  return (
    <Routes>
      {/* Public */}
      <Route path={PATHS.login} element={<Login />} />

      {/* Protected */}
      <Route element={<ProtectedRoute />}>
        <Route element={<SidebarLayout />}>
          <Route path="/" element={<Navigate to={PATHS.dashboard} replace />} />
          <Route path={PATHS.dashboard} element={<Dashboard />} />
          <Route path={PATHS.users} element={<Users />} />
          <Route path={PATHS.vendors} element={<Vendors />} />
          <Route path={PATHS.vendorDetails} element={<VendorDetails />} />
          <Route path={PATHS.pendingApprovals} element={<PendingApprovals />} />
          <Route path={PATHS.notifications} element={<Notifications />} />
          <Route path={PATHS.loyalty} element={<LoyaltySettings />} />
          <Route path={PATHS.admins} element={<Admins />} />
          <Route path={PATHS.categories} element={<Categories />} />
        </Route>    
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to={PATHS.dashboard} replace />} />
    </Routes>
  );
}

// src/components/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/hooks/useAuth";
import { usePermissions } from "@/contexts/PermissionContext";
import { useEffect } from "react";

interface Props {
  permission?: string;
  children?: React.ReactNode; // ✅ Add children support
}

export default function ProtectedRoute({ permission, children }: Props) {
  const { isAuthenticated, user, isBootstrapped } = useAuth();
  const { hasPermission, setUserPermissions } = usePermissions();
  const location = useLocation();

  // ✅ Sync user permissions to context when user changes
  useEffect(() => {
    if (user && user.permissions) {
      setUserPermissions(user as any);
    }
  }, [user, setUserPermissions]);

  // Wait for auth initialization
  if (!isBootstrapped) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  // Check authentication
  if (!isAuthenticated) {
    return (
      <Navigate
        to={PATHS.login}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  // ✅ Check permission if specified
  if (permission && !hasPermission(permission)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don't have permission to access this page. Please contact your administrator if you believe this is an error.
          </p>
          <button
            onClick={() => window.history.back()}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // ✅ Render children if provided, otherwise render Outlet
  return children ? <>{children}</> : <Outlet />;
}

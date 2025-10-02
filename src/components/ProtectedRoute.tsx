import { Navigate, Outlet, useLocation } from "react-router-dom";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/hooks/useAuth";

interface Props {
  roles?: string[];
}

export default function ProtectedRoute({ roles }: Props) {
  const { isAuthenticated, user, isBootstrapped } = useAuth();
  const location = useLocation(); // ✅ get location
  if (!isBootstrapped) return null; // wait for auth init
  if (!isAuthenticated) {
    // alert("User not authenticated, redirecting to login");
    return (
      <Navigate
        to={PATHS.login}
        replace
        state={{ from: location.pathname }} // ✅ only store string path
      />
    );
  }

  if (roles && !roles.some((r) => user?.roles.includes(r as any))) {
    return <Navigate to={PATHS.dashboard} replace />;
  }

  return <Outlet />;
}

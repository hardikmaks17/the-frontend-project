import { Navigate } from "react-router-dom";

// Types
import type { IRouteGuard } from "types/index";

// Hooks
import { isAuthenticated } from "@hooks/useAuth";

const GuestGuard = ({ children }: IRouteGuard) => {
  if (isAuthenticated()) {
    // Redirect to dashboard if already authenticated
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default GuestGuard;

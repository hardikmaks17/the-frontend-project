import { Navigate } from "react-router-dom";

// Types
import type { IRouteGuard } from "types/index";

// Hooks
import { useAuth } from "@hooks/useAuth";

// Utils
import { RoutePaths } from "@utils/routes";

const GuestGuard = ({ children }: IRouteGuard) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={RoutePaths.INDEX} replace />;
  }

  return <>{children}</>;
};

export default GuestGuard;

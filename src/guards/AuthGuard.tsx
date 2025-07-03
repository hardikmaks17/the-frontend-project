// import { Navigate } from "react-router-dom";

// Types
import type { IRouteGuard } from "types/index";

// Hooks
// import { isAuthenticated } from "@hooks/useAuth";

const AuthGuard = ({ children }: IRouteGuard) => {
  // @TODO:: handle auth logic
  // if (!isAuthenticated()) {
  //   // Redirect to login if not authenticated
  //   return <Navigate to="/login" replace />;
  // }
  return <>{children}</>;
};

export default AuthGuard;

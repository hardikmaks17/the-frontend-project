import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

// Types
import type { IAuthLoginResponse } from "types/api/auth";

// Hooks
import { useAppDispatch, useAppSelector } from "@hooks/index";

// Redux
import { logout, login } from "@redux/reducers/profileReducer";

// Utils
import { RoutePaths } from "@utils/routes";

interface IUseAuthReturn {
  token: string | null;
  isAuthenticated: boolean;
  handleLogin: (data: IAuthLoginResponse) => void;
  handleLogout: () => void;
}

const useAuth = (): IUseAuthReturn => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const profile = useAppSelector((state) => state.profile);
  const token = profile.accessToken || null;
  const isAuthenticated = !!token;

  const handleLogin = useCallback(
    (data: IAuthLoginResponse) => {
      dispatch(login(data));
      navigate(RoutePaths.INDEX);
    },
    [dispatch, navigate],
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
    navigate(RoutePaths.INDEX);
  }, [dispatch, navigate]);

  return { token, isAuthenticated, handleLogin, handleLogout };
};

export default useAuth;

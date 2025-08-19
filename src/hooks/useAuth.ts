import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Types
import type { IAuthLoginResponse } from "types/api/auth";
import type { RootState } from "store";

// Redux
import { logout, login } from "@redux/features/profileSlice";

// Utils
import { RoutePaths } from "@utils/routes";

interface IUseAuthReturn {
  token: string | null;
  isAuthenticated: boolean;
  handleLogin: (data: IAuthLoginResponse) => void;
  handleLogout: () => void;
}

export const useAuth = (): IUseAuthReturn => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const profile = useSelector((state: RootState) => state.profile);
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

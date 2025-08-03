import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

// Utils
import { TOKEN_KEY } from "@utils/constants";
import { RoutePaths } from "@utils/routes";
import { getAuthToken } from "@utils/auth";

interface IUseAuthReturn {
  token: string | null;
  isAuthenticated: boolean;
  handleLogin: (newToken: string) => void;
  handleLogout: () => void;
}

export const useAuth = (): IUseAuthReturn => {
  const navigate = useNavigate();

  const [token, setToken] = useState<string | null>(() => {
    return typeof window !== "undefined" ? getAuthToken() : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!token);

  const handleLogin = useCallback((newToken: string) => {
    window.localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
    setIsAuthenticated(true);
    navigate(RoutePaths.INDEX);
  }, []);

  const handleLogout = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setIsAuthenticated(false);
    navigate(RoutePaths.INDEX);
  }, [navigate]);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedToken = getAuthToken();
      setToken(storedToken);
      setIsAuthenticated(!!storedToken);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return { token, isAuthenticated, handleLogin, handleLogout };
};

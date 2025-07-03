export enum RoutePaths {
  INDEX = "/",
  FOURZEROFOUR = "*",
  UNAUTHORIZED = "/unauthorized",
  DASHBOARD = "/dashboard",
  LOGIN = "/login",
  REGISTER = "/register",
  FORGOT_PASSWORD = "/forgot-password",
  RESET_PASSWORD = "/reset-password/:token",
  SETTINGS = "/settings",
  SETTINGS_PROFILE = "/settings/profile",
  QUOTES = "/quotes",
}

export enum RouteTitles {
  INDEX = "Frontend Project",
  FOURZEROFOUR = "404",
  UNAUTHORIZED = "Unauthorized",
  DASHBOARD = "Dashboard",
  LOGIN = "Login",
  REGISTER = "Register",
  FORGOT_PASSWORD = "Forgot Password",
  RESET_PASSWORD = "Reset Password",
  SETTINGS = "Settings",
  SETTINGS_PROFILE = "Profile Settings",
  QUOTES = "Quotes",
}

export const AppRoutes = {
  INDEX: { path: RoutePaths.INDEX, title: RouteTitles.INDEX },
  FOURZEROFOUR: {
    path: RoutePaths.FOURZEROFOUR,
    title: RouteTitles.FOURZEROFOUR,
  },
  UNAUTHORIZED: {
    path: RoutePaths.UNAUTHORIZED,
    title: RouteTitles.UNAUTHORIZED,
  },
  DASHBOARD: { path: RoutePaths.DASHBOARD, title: RouteTitles.DASHBOARD },
  LOGIN: { path: RoutePaths.LOGIN, title: RouteTitles.LOGIN },
  REGISTER: { path: RoutePaths.REGISTER, title: RouteTitles.REGISTER },
  FORGOT_PASSWORD: {
    path: RoutePaths.FORGOT_PASSWORD,
    title: RouteTitles.FORGOT_PASSWORD,
  },
  RESET_PASSWORD: {
    path: RoutePaths.RESET_PASSWORD,
    title: RouteTitles.RESET_PASSWORD,
  },
  SETTINGS: {
    path: RoutePaths.SETTINGS,
    title: RouteTitles.SETTINGS,
  },
  SETTINGS_PROFILE: {
    path: RoutePaths.SETTINGS_PROFILE,
    title: RouteTitles.SETTINGS_PROFILE,
  },
  QUOTES: {
    path: RoutePaths.QUOTES,
    title: RouteTitles.QUOTES,
  },
};

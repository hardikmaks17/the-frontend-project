export enum RoutePaths {
  INDEX = "/",
  FOURZEROFOUR = "*",
  UNAUTHORIZED = "/unauthorized",
  DASHBOARD = "/admin/dashboard",
  LOGIN = "/auth/login",
  REGISTER = "/auth/register",
  FORGOT_PASSWORD = "/auth/forgot-password",
  RESET_PASSWORD = "/auth/reset-password/:token",
  SETTINGS = "/admin/settings",
  SETTINGS_PROFILE = "/admin/settings/profile",
  QUOTES = "/admin/quotes",
  TODOS = "/admin/todos",
  USERS = "/admin/users",
  ECOMMERCE = "/app/ecommerce",
  ECOMMERCE_PRODUCT = "/app/ecommerce/product/:id",
  ECOMMERCE_CART = "/app/ecommerce/cart",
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
  TODOS = "Todos",
  USERS = "Users",
  ECOMMERCE = "Ecommerce",
  ECOMMERCE_PRODUCT = "Product Detail",
  ECOMMERCE_CART = "Cart",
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
  TODOS: {
    path: RoutePaths.TODOS,
    title: RouteTitles.TODOS,
  },
  USERS: {
    path: RoutePaths.USERS,
    title: RouteTitles.USERS,
  },
  ECOMMERCE: {
    path: RoutePaths.ECOMMERCE,
    title: RouteTitles.ECOMMERCE,
  },
  ECOMMERCE_PRODUCT: {
    path: RoutePaths.ECOMMERCE_PRODUCT,
    title: RouteTitles.ECOMMERCE_PRODUCT,
  },
  ECOMMERCE_CART: {
    path: RoutePaths.ECOMMERCE_CART,
    title: RouteTitles.ECOMMERCE_CART,
  },
};

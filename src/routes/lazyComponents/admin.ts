import { lazy } from "react";

export const AdminLoginPage = lazy(
  () => import("@pages/admin/authentication/login"),
);
export const AdminDashboardPage = lazy(() => import("@pages/admin/dashboard"));
export const AdminQuotesPage = lazy(() => import("@pages/admin/quotes"));
export const AdminTodosPage = lazy(() => import("@pages/admin/todos"));
export const AdminProfileSettingsPage = lazy(
  () => import("@pages/admin/settings/profile"),
);

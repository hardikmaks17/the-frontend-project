import { lazy } from "react";

export const AdminDashboardPage = lazy(() => import("@pages/admin/dashboard"));
export const AdminQuotesPage = lazy(() => import("@pages/admin/quotes"));
export const AdminTodosPage = lazy(() => import("@pages/admin/todos"));
export const AdminUsersPage = lazy(() => import("@pages/admin/users"));
export const AdminProfileSettingsPage = lazy(
  () => import("@pages/admin/settings/profile"),
);

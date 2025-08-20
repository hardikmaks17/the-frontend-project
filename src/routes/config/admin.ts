// Types
import type { IRouteConfig } from "types/index";

// Utils
import { AppRoutes } from "@utils/routes";

// Components
import AuthGuard from "@guards/AuthGuard";
import AdminLayout from "@layouts/adminLayout/index";
import {
  AdminDashboardPage,
  AdminProfileSettingsPage,
  AdminQuotesPage,
  AdminTodosPage,
  AdminUsersPage,
} from "@routes/lazyComponents/admin";

export const adminRoutes: IRouteConfig[] = [
  {
    path: AppRoutes.DASHBOARD.path,
    title: AppRoutes.DASHBOARD.title,
    component: AdminDashboardPage,
    layout: AdminLayout,
    guard: AuthGuard,
  },
  {
    path: AppRoutes.SETTINGS_PROFILE.path,
    title: AppRoutes.SETTINGS_PROFILE.title,
    component: AdminProfileSettingsPage,
    layout: AdminLayout,
    guard: AuthGuard,
  },
  {
    path: AppRoutes.QUOTES.path,
    title: AppRoutes.QUOTES.title,
    component: AdminQuotesPage,
    layout: AdminLayout,
    guard: AuthGuard,
  },
  {
    path: AppRoutes.TODOS.path,
    title: AppRoutes.TODOS.title,
    component: AdminTodosPage,
    layout: AdminLayout,
    guard: AuthGuard,
  },
  {
    path: AppRoutes.USERS.path,
    title: AppRoutes.USERS.title,
    component: AdminUsersPage,
    layout: AdminLayout,
    guard: AuthGuard,
  },
];

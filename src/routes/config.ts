// Types
import type { IRouteConfig } from "types/index";

// Utils
import { AppRoutes } from "@utils/routes";

// Components
import GuestGuard from "@guards/GuestGuard";
import MainLayout from "@layouts/mainLayout/index";
import {
  DashboardPage,
  LandingPage,
  LoginPage,
  ProfileSettingsPage,
} from "./lazyComponents";

export const routes: IRouteConfig[] = [
  {
    path: AppRoutes.LOGIN.path,
    title: AppRoutes.LOGIN.title,
    component: LoginPage,
    guard: GuestGuard,
  },
  {
    path: AppRoutes.INDEX.path,
    title: AppRoutes.INDEX.title,
    component: LandingPage,
    layout: MainLayout,
    index: true,
  },
  {
    path: AppRoutes.DASHBOARD.path,
    title: AppRoutes.DASHBOARD.title,
    component: DashboardPage,
    layout: MainLayout,
    guard: GuestGuard,
  },
  {
    path: AppRoutes.SETTINGS_PROFILE.path,
    title: AppRoutes.SETTINGS_PROFILE.title,
    component: ProfileSettingsPage,
    layout: MainLayout,
    guard: GuestGuard,
  },
];

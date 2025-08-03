// Types
import type { IRouteConfig } from "types/index";

// Utils
import { AppRoutes } from "@utils/routes";

// Components
import GuestGuard from "@guards/GuestGuard";
import {
  AuthForgotPasswordPage,
  AuthLoginPage,
  AuthSignupPage,
} from "@routes/lazyComponents/auth";

export const authRoutes: IRouteConfig[] = [
  {
    path: AppRoutes.LOGIN.path,
    title: AppRoutes.LOGIN.title,
    component: AuthLoginPage,
    guard: GuestGuard,
  },
  {
    path: AppRoutes.REGISTER.path,
    title: AppRoutes.REGISTER.title,
    component: AuthSignupPage,
    guard: GuestGuard,
  },
  {
    path: AppRoutes.FORGOT_PASSWORD.path,
    title: AppRoutes.FORGOT_PASSWORD.title,
    component: AuthForgotPasswordPage,
    guard: GuestGuard,
  },
];

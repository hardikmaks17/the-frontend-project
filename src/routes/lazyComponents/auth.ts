import { lazy } from "react";

export const AuthLoginPage = lazy(() => import("@pages/authentication/login"));
export const AuthSignupPage = lazy(
  () => import("@pages/authentication/register"),
);
export const AuthForgotPasswordPage = lazy(
  () => import("@pages/authentication/forgotPassword"),
);

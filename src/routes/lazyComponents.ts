import { lazy } from "react";

// export const HomePage = lazy(() =>
//   import("../pages").then((m) => ({ default: m.HomePage })),
// );

export const LandingPage = lazy(() => import("@pages/landing"));
export const LoginPage = lazy(() => import("@pages/authentication/login"));
export const DashboardPage = lazy(() => import("@pages/dashboard"));
export const QuotesPage = lazy(() => import("@pages/quotes"));
export const ProfileSettingsPage = lazy(
  () => import("@pages/settings/profile"),
);

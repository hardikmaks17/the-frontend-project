import { lazy } from "react";

export const LandingPage = lazy(() =>
  import("@pages/public/landing").then((m) => ({ default: m.default })),
);

export const FourZeroFour = lazy(() =>
  import("@pages/public/fourZeroFour").then((m) => ({ default: m.default })),
);

// Types
import type { IRouteConfig } from "types/index";

// Utils
import { AppRoutes } from "@utils/routes";

// Components
import { FourZeroFour, LandingPage } from "@routes/lazyComponents/public";

export const publicRoutes: IRouteConfig[] = [
  {
    path: AppRoutes.INDEX.path,
    title: AppRoutes.INDEX.title,
    component: LandingPage,
    index: true,
  },
  {
    path: AppRoutes.FOURZEROFOUR.path,
    title: AppRoutes.FOURZEROFOUR.title,
    component: FourZeroFour,
  },
];

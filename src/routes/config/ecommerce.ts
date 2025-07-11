// Types
import type { IRouteConfig } from "types/index";

// Utils
import { AppRoutes } from "@utils/routes";

// Components
import AuthGuard from "@guards/AuthGuard";
import EcommerceLayout from "@layouts/ecommerceLayout/index";
import { AppEcommerce } from "@routes/lazyComponents/ecommerce";

export const ecommerceRoutes: IRouteConfig[] = [
  {
    path: AppRoutes.ECOMMERCE.path,
    title: AppRoutes.ECOMMERCE.title,
    component: AppEcommerce,
    guard: AuthGuard,
    layout: EcommerceLayout,
  },
];

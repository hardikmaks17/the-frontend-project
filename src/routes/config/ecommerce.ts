// Types
import type { IRouteConfig } from "types/index";

// Utils
import { AppRoutes } from "@utils/routes";

// Components
import AuthGuard from "@guards/AuthGuard";
import EcommerceLayout from "@layouts/ecommerceLayout/index";
import {
  AppEcommerce,
  AppEcommerceCart,
  AppEcommerceProductDetail,
} from "@routes/lazyComponents/ecommerce";

export const ecommerceRoutes: IRouteConfig[] = [
  {
    path: AppRoutes.ECOMMERCE.path,
    title: AppRoutes.ECOMMERCE.title,
    component: AppEcommerce,
    guard: AuthGuard,
    layout: EcommerceLayout,
  },
  {
    path: AppRoutes.ECOMMERCE_PRODUCT.path,
    title: AppRoutes.ECOMMERCE_PRODUCT.title,
    component: AppEcommerceProductDetail,
    guard: AuthGuard,
    layout: EcommerceLayout,
  },
  {
    path: AppRoutes.ECOMMERCE_CART.path,
    title: AppRoutes.ECOMMERCE_CART.title,
    component: AppEcommerceCart,
    guard: AuthGuard,
    layout: EcommerceLayout,
  },
];

import { lazy } from "react";

export const AppEcommerce = lazy(() => import("@pages/apps/ecommerce"));
export const AppEcommerceProductDetail = lazy(
  () => import("@pages/apps/ecommerce/shop/ProductDetail"),
);
export const AppEcommerceCart = lazy(
  () => import("@pages/apps/ecommerce/cart"),
);

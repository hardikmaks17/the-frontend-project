import { publicRoutes } from "@routes/config/public";
import { adminRoutes } from "@routes/config/admin";
import { ecommerceRoutes } from "@routes/config/ecommerce";
import { authRoutes } from "./auth";

export const routes = [
  ...publicRoutes,
  ...authRoutes,
  ...adminRoutes,
  ...ecommerceRoutes,
];

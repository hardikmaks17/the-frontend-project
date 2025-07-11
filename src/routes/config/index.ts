import { publicRoutes } from "@routes/config/public";
import { adminRoutes } from "@routes/config/admin";
import { ecommerceRoutes } from "@routes/config/ecommerce";

export const routes = [...publicRoutes, ...adminRoutes, ...ecommerceRoutes];

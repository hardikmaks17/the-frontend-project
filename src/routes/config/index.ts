import { adminRoutes } from "@routes/config/admin";
import { publicRoutes } from "@routes/config/public";

export const routes = [...adminRoutes, ...publicRoutes];

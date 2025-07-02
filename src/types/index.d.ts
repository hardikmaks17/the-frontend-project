// Types
import type { ReactNode } from "react";

export interface IRouteGuard {
  children: ReactNode;
}

export type Guard = (props: IRouteGuard) => ReactNode;

export interface IRouteConfig {
  path: string;
  title?: string;
  component: React.ComponentType<any>;
  layout?: React.ComponentType<any>;
  guard?: Guard;
  children?: IRouteConfig[];
  index?: boolean;
}

import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";

// Types
import type { IRouteConfig } from "types/index";

interface AppRoutesProps {
  routes: IRouteConfig[];
}

export const AppRoutes = ({ routes }: AppRoutesProps) => {
  const renderRoute = (route: IRouteConfig) => {
    const Component = route.component;
    const Layout = route.layout;
    const Guard = route.guard;

    let element = (
      <Suspense fallback={<div>Loading...</div>}>
        <Component />
      </Suspense>
    );

    if (Guard) {
      element = <Guard>{element}</Guard>;
    }

    if (Layout) {
      element = <Layout>{element}</Layout>;
    }

    return route.index ? (
      <Route key={route.path} path={route.path} element={element} index></Route>
    ) : (
      <Route key={route.path} path={route.path} element={element}>
        {route.children?.map(renderRoute)}
      </Route>
    );
  };

  return <Routes>{routes.map(renderRoute)}</Routes>;
};

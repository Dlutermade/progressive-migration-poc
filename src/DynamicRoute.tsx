import { useEffect, useState } from "react";
import type { FC, ReactElement } from "react";

type DynamicRouteProps = {
  specificRoutes: Array<{
    urlPatterns: Array<string | RegExp>;
    route: ReactElement;
  }>;
  defaultRoute: ReactElement;
};

const DynamicRoute: FC<DynamicRouteProps> = ({
  specificRoutes,
  defaultRoute,
}) => {
  const [currentRouteIndex, setCurrentRouteIndex] = useState(-1);
  console.log(
    "[DynamicRoute] render with currentRouteIndex:",
    currentRouteIndex
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hashPath = location.hash.split("?")[0];
      const matchedIndex = specificRoutes.findIndex((routeConfig) =>
        routeConfig.urlPatterns.some((pattern) => {
          console.log(
            "[DynamicRoute] matching hashPath:",
            hashPath,
            "with pattern:",
            pattern
          );

          console.log(
            "[DynamicRoute] match result:",
            pattern instanceof RegExp
              ? pattern.test(hashPath)
              : pattern === hashPath
          );

          return pattern instanceof RegExp
            ? pattern.test(hashPath)
            : pattern === hashPath;
        })
      );
      setCurrentRouteIndex(matchedIndex);
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Initial check on mount

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [specificRoutes]);

  const matchedRoute = specificRoutes[currentRouteIndex];

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (matchedRoute) {
    return matchedRoute.route;
  }

  return defaultRoute;
};

export default DynamicRoute;

import { useEffect, useState, type FC, type ReactElement } from "react";

type DynamicRouteProps = {
  specificRoutes: {
    urlPatterns: string[];
    route: ReactElement;
  }[];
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
        routeConfig.urlPatterns.includes(hashPath)
      );
      setCurrentRouteIndex(matchedIndex);
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [specificRoutes]);

  const matchedRoute = specificRoutes[currentRouteIndex];

  if (matchedRoute) {
    return matchedRoute.route;
  }

  return defaultRoute;
};

export default DynamicRoute;

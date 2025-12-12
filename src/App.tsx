import { HashRouter, Switch, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import BaseLayout from "./layout/BaseLayout";
import DynamicRoute from "./DynamicRoute";
import { useMemo } from "react";

const safeTransformStringToURL = (urlString: string): URL => {
  return new URL(urlString);
};

const urlParser = (urlString: string) => {
  const url = safeTransformStringToURL(urlString);

  const [hashPath] = url.hash.split("?");
  return hashPath;
};

const hashPath = urlParser(location.href);

const count = { current: 0 };

function App() {
  // eslint-disable-next-line react-hooks/immutability
  console.log("Current hash path:", hashPath, count.current++);

  // 動態路由
  // dynamic routing

  const specificRoutes = useMemo(() => [], []);

  const defaultRoute = useMemo(
    () => (
      <HashRouter>
        <Switch>
          <BaseLayout>
            <Route path="/" exact>
              <Home />
            </Route>
            <Route path="/about" exact>
              <About />
            </Route>
          </BaseLayout>
        </Switch>
      </HashRouter>
    ),
    []
  );

  return (
    <DynamicRoute specificRoutes={specificRoutes} defaultRoute={defaultRoute} />
  );
}

export default App;

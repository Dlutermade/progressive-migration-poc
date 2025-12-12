import { HashRouter, Route, Switch } from "react-router-dom";
import { useMemo } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import BaseLayout from "./layout/BaseLayout";
import DynamicRoute from "./DynamicRoute";
import NewApp from "./new-src/Main";

const safeTransformStringToURL = (urlString: string): URL => {
  return new URL(urlString);
};

const urlParser = (urlString: string) => {
  const url = safeTransformStringToURL(urlString);

  const [hashPath] = url.hash.split("?");
  return hashPath;
};

const hashPath = urlParser(location.href);

const renderCountRef = { current: 0 };

function App() {
  console.log("Current hash path:", hashPath, renderCountRef.current++);

  const specificRoutes = useMemo(
    () => [
      {
        urlPatterns: [new RegExp("^#/new-src"), new RegExp("^#/post")],
        route: <NewApp />,
      },
    ],
    []
  );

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

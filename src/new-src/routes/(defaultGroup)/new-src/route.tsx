import { Link, Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(defaultGroup)/new-src")({
  component: RouteComponent,
});

const LayoutCounterRef = { current: 0 };

function RouteComponent() {
  console.log("[NewSrc RouteComponent] render", ++LayoutCounterRef.current);

  return (
    <div>
      Hello "/new-src"!
      <div
        style={{
          display: "flex",
          gap: "16px",
        }}
      >
        <Link to="/new-src/home">Go to /new-src/home</Link>
        <Link to="/new-src">Go to /new-src/</Link>
        <a href="#/">Go to /</a>
        <a href="#/about">Go to /about</a>
      </div>
      <div
        style={{
          padding: "100px",
        }}
      ></div>
      <Outlet />
    </div>
  );
}

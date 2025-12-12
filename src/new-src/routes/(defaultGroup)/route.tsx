import { Link, Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(defaultGroup)")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/(defaultGroup)"!
      <div
        style={{
          display: "flex",
          gap: "20px",
          fontSize: "20px",
        }}
      >
        <Link to="/new-src">new-src</Link>
        <Link to="/post">Post Home</Link>
      </div>
      <hr />
      <Outlet />
    </div>
  );
}

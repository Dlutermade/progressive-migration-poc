import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(defaultGroup)/new-src/home")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/new-src/home"!</div>;
}

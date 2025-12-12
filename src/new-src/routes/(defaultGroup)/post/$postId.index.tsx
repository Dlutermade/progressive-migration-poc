import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/(defaultGroup)/post/$postId/")({
  component: RouteComponent,
  beforeLoad: (context) => {
    // validate postId param is number
    const postId = context.params.postId;
    if (isNaN(Number(postId))) {
      throw redirect({
        to: "/new-src/home",
      });
    }
  },
});

function RouteComponent() {
  const { postId } = Route.useParams();

  return (
    <div>
      {" "}
      Hello '/post/$postId/!
      <div>postId: {postId}</div>
    </div>
  );
}

import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/(defaultGroup)/post/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      Hello "/post/"!
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <hr />
      <Link to="/post/$postId" params={{ postId: count.toString() }}>
        Go to post 123
      </Link>
    </div>
  );
}

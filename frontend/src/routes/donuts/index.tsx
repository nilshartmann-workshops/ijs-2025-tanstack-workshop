import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/donuts/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/donuts/"!</div>;
}

import { createFileRoute } from "@tanstack/react-router";
import Note from "@/routes/_infos/-Note.tsx";

export const Route = createFileRoute("/_infos/about")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/_infos/about"! <Note />
    </div>
  );
}

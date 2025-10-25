import { createFileRoute, useParams } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchDonutDetailsOpts } from "@/queries.ts";
import DonutDetail from "@/components/DonutDetail.tsx";
import LoadingIndicator from "@/components/LoadingIndicator.tsx";

export const Route = createFileRoute("/donuts/$donutId")({
  // Not bad, user has feedback, but does not help with
  //   request waterfall (donut detail -> comment list)
  pendingComponent: LoadingIndicator,
  head({ params }) {
    return {
      meta: [
        {
          // TypeSafe!
          title: "Donut " + params.donutId,
        },
      ],
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { donutId } = Route.useParams();

  const { data: donut } = useSuspenseQuery(fetchDonutDetailsOpts(donutId));
  //         ^---- TypeSafe!
  return <DonutDetail donut={donut} />;
}

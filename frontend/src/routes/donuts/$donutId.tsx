import { createFileRoute, useParams } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  fetchCommentsOpts,
  fetchDonutDetailsOpts,
  fetchDonutListOpts,
} from "@/queries.ts";
import DonutDetail from "@/components/DonutDetail.tsx";
import LoadingIndicator from "@/components/LoadingIndicator.tsx";
import DonutNotFound from "@/routes/donuts/-DonutNotFound.tsx";

export const Route = createFileRoute("/donuts/$donutId")({
  // Not bad, user has feedback, but does not help with
  //   request waterfall (donut detail -> comment list)
  notFoundComponent: DonutNotFound,
  pendingComponent: LoadingIndicator,
  async loader({ params, context }) {
    // beware of the order!
    context.queryClient.ensureQueryData(fetchCommentsOpts(params.donutId));

    // make the server (SSR) wait for the data
    return context.queryClient.ensureQueryData(
      fetchDonutDetailsOpts(params.donutId),
    );

    // ...now both of our request running in parallel.
    // As both took ~2000ms, we don't see the loading indicator
    // for CommentList anymore... 🥳
  },
  head({ params, loaderData }) {
    return {
      meta: [
        {
          // TypeSafe!
          // here we have access to loaderdata
          title: loaderData?.name + " Donutigram",
        },
      ],
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { donutId } = Route.useParams();

  // we could access the donut here, but useSuspenseQuery is more easily...
  // const data = Route.useLoaderData();

  const { data: donut } = useSuspenseQuery(fetchDonutDetailsOpts(donutId));
  //         ^---- TypeSafe!
  return <DonutDetail donut={donut} />;
}

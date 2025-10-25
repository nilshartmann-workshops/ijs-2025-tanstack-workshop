import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Suspense } from "react";
import { fetchDonutListOpts } from "@/queries.ts";
import DonutList from "@/components/DonutList.tsx";
import FavList from "@/components/FavList.tsx";
import LoadingIndicator from "@/components/LoadingIndicator.tsx";
import DonutListFetchingIndicator from "@/components/DonutListFetchingIndicator.tsx";

const DonutListSearchParams = z.object({
  orderBy: z.enum(["name", "likes"]).optional(),
});

export const Route = createFileRoute("/donuts/")({
  component: RouteComponent,
  validateSearch: DonutListSearchParams,
  // 🤔 what happens when we move back- and forth (list <-> detail)
  //    -> suddenly it's fast!
  //    -> enable devtools and inspect cache
  //    -> where is cache populated? where are requests executed?
  //        -> initial: on server!
  //        -> cache content is streamed to client!
  pendingComponent: () => <LoadingIndicator />,
});

function RouteComponent() {
  // 🤔 what happens when we add an invalid 'orderBy' to our url?
  const { orderBy } = Route.useSearch();

  // isFetching returns true when data is in the cached but it's
  //  re-fetched
  const { data: donuts, isFetching } = useSuspenseQuery(
    fetchDonutListOpts(orderBy),
  );

  return (
    <div className={"DonutListRouteComponent"}>
      <div className={"OrderButtons"}>
        <Link
          to={"/donuts"}
          search={{
            orderBy: "name",
          }}
        >
          Name
        </Link>
        <Link
          to={"/donuts"}
          search={{
            orderBy: "likes",
          }}
        >
          Likes
        </Link>
      </div>
      <div className={"relative"}>
        <DonutList donuts={donuts} />
        {isFetching && <DonutListFetchingIndicator />}
      </div>
      {/*
         DISABLE FavList temporarily,
         because otherwise cache prepulation can be confusing
      */}
      {/* <FavList favIds={["1", "2"]} />*/}
    </div>
  );
}

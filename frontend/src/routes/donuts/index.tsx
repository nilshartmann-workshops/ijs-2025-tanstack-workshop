import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { fetchDonutListOpts } from "@/queries.ts";
import DonutList from "@/components/DonutList.tsx";
import FavList from "@/components/FavList.tsx";
import LoadingIndicator from "@/components/LoadingIndicator.tsx";

const DonutListSearchParams = z.object({
  orderBy: z.enum(["name", "likes"]).optional(),
});

export const Route = createFileRoute("/donuts/")({
  component: RouteComponent,
  validateSearch: DonutListSearchParams,
  pendingComponent: () => <LoadingIndicator />,
});

function RouteComponent() {
  // 🤔 what happens when we add an invalid 'orderBy' to our url?
  const { orderBy } = Route.useSearch();
  const { data: donuts } = useSuspenseQuery(fetchDonutListOpts(orderBy));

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
      <DonutList donuts={donuts} />
      <FavList favIds={["1", "2"]} />
    </div>
  );
}

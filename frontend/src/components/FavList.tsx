import { Suspense } from "react";
import FavDonut from "@/components/FavDonut.tsx";
import LoadingIndicator from "@/components/LoadingIndicator.tsx";
import FavDonutFallback from "@/components/FavDonutFallback.tsx";

type FavListProps = {
  favIds?: string[];
};
export default function FavList({ favIds }: FavListProps) {
  return (
    <div className={"FavList"}>
      <h2>My favs</h2>
      {/*
        OPTION 1: Do not wait for the whole list
         -> look at network tab: what happens
         -> what happen in our cache
        */}
      {favIds?.map((id) => (
        // OPTION 2: Wait for each individually
        <Suspense fallback={<FavDonutFallback />} key={id}>
          <FavDonut donutId={id} />
        </Suspense>
      ))}
    </div>
  );
}

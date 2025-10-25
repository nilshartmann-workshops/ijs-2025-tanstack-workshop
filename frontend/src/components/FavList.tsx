import { Suspense } from "react";
import FavDonut from "@/components/FavDonut.tsx";
import LoadingIndicator from "@/components/LoadingIndicator.tsx";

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
      <Suspense fallback={<LoadingIndicator />}>
        {favIds?.map((id) => (
          <div key={id}>
            <FavDonut donutId={id} />
          </div>
        ))}
      </Suspense>
    </div>
  );
}

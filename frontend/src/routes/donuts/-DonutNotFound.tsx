import { getRouteApi } from "@tanstack/react-router";

const Route = getRouteApi("/donuts/$donutId");

export default function DonutNotFound() {
  const { donutId } = Route.useParams();

  return <div className={"DonutNotFound"}>Donut {donutId} not found. 😢</div>;
}

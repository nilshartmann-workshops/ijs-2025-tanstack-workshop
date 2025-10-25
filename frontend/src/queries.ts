import _ky, { HTTPError } from "ky";
import {
  mutationOptions,
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { createIsomorphicFn, createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { DonutCommentDtoList, DonutDto, DonutDtoList } from "@/types";

const ky = _ky.extend({
  retry: 0,
  timeout: 5000,
});

const isOnTheServer = createIsomorphicFn()
  .client((a: string) => {
    console.log("Here is the client", a);
    return false;
  })
  .server((a) => {
    console.log("I'm on the server", a);
    return true;
  });

const loadSingleDonut = createServerFn({ method: "GET" })
  .inputValidator((data) => {
    if (typeof data !== "string") {
      throw new Error("Please specify donutId");
    }
    return data;
  })
  .handler(async ({ data: donutId }) => {
    try {
      const response = await ky
        .get(`http://localhost:7200/api/donuts/${donutId}?slow=r10`)
        .json();
      return DonutDto.parse(response);
    } catch (err) {
      if (err instanceof HTTPError && err.response?.status === 404) {
        throw notFound();
      }
      throw err;
    }
  });

export const fetchDonutDetailsOpts = (donutId: string) =>
  queryOptions({
    queryKey: ["donuts", "details", donutId],
    // 🤔 what happen when we slowdown the detail request,
    //    but make the list request faster
    //     (note the "r" in our delay)
    //    -> it holds back the whole page from rendering! 😱
    //    -> make experiments with Suspense
    //       -> around the whole list
    //       -> around a single entity
    // -> loading donut detail routes takes forever
    //     -> we could add pending component,
    //     -> but we introduced a waterfall 😱
    //     🕵️‍♂️ (look at the network tab => comments are still loaded and rendered
    //         on server, request stays open)
    // WHERE IS OUR REQUEST EXECUTED?
    //  -> loader are isomorphic
    //  -> components are rendered both at server and client
    //  -> using a server function, we can be sure that we're on the serverside
    async queryFn() {
      const isOnServer = isOnTheServer(donutId);
      console.log("Am I on the server", isOnServer);
      return loadSingleDonut({ data: donutId });
    },
  });

type FetchDonutListOptsArgs = "" | "name" | "likes";

export const fetchDonutListOpts = (orderBy: FetchDonutListOptsArgs = "") =>
  queryOptions({
    queryKey: ["donuts", "list", { orderBy }],
    async queryFn() {
      // 🤔 what happens, when we slow down here?
      // 🤔 what happens, when we slow down here AND RE-ORDER the list
      const response = await ky
        .get("http://localhost:7200/api/donuts?orderBy=" + orderBy + "&slow=0")
        .json();
      return DonutDtoList.parse(response);
    },
  });

export const fetchCommentsOpts = (donutId: string) =>
  queryOptions({
    queryKey: ["donuts", "detail", donutId, "comments"],
    async queryFn() {
      const r = await ky
        // we now wait 4000ms for the whole page,
        // even a suspense bounday helps a little
        .get(`http://localhost:7200/api/donuts/${donutId}/comments?slow=100`)
        .json();
      return DonutCommentDtoList.parse(r);
    },
  });

export const useLikeMutation = (donutId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    async mutationFn() {
      const response = await ky
        .put(`http://localhost:7200/api/donuts/${donutId}/likes?slow=2000`)
        .json();
      return DonutDto.parse(response);
    },
    onSuccess(newValue) {
      // option 1: invalidate detail query
      // queryClient.invalidateQueries({
      //   queryKey: fetchDonutDetailOpts(donutId).queryKey,
      // });

      // option 2: update cache directly
      queryClient.setQueryData(
        fetchDonutDetailsOpts(donutId).queryKey,
        (currentValue) => {
          return newValue;
        },
      );

      // invalidate the donut list
      //  🤔 when does this query runs?
      //     -> only when we navigate back to the "/donuts" route
      //     -> (not immediately, but only when the query is needed!)
      queryClient.invalidateQueries({
        queryKey: fetchDonutListOpts().queryKey.slice(0, 2),
        exact: false,
      });
    },
  });
};

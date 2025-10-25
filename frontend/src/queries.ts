import _ky, { HTTPError } from "ky";
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { DonutCommentDtoList, DonutDto, DonutDtoList } from "@/types";

const ky = _ky.extend({
  retry: 0,
  timeout: 5000,
});

export const fetchDonutDetailsOpts = (donutId: string) =>
  queryOptions({
    queryKey: ["donuts", "details", donutId],
    async queryFn() {
      const response = await ky
        .get(`http://localhost:7200/api/donuts/${donutId}`)
        .json();
      return DonutDto.parse(response);
    },
  });

type FetchDonutListOptsArgs = "" | "name" | "likes";

export const fetchDonutListOpts = (orderBy: FetchDonutListOptsArgs = "") =>
  queryOptions({
    queryKey: ["donuts", "list", { orderBy }],
    async queryFn() {
      // 🤔 what happens, when we slow down here?
      const response = await ky
        .get(
          "http://localhost:7200/api/donuts?orderBy=" + orderBy + "&slow=2000",
        )
        .json();
      return DonutDtoList.parse(response);
    },
  });

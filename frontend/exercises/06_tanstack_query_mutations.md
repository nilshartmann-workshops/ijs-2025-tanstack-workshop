# Exercise: TanStack Query Mutation

# Task

- Add a mutation for liking a donut

# Steps

1. Write a custom hook for the `likeMutation` in `src/queries.ts`
    - You can use `ky` or `fetch` for writing the data
    - The endpoint is `PUT` `http://locahost:7200/api/donuts/DONUT_ID/likes`
      - (no payload)
    - The endpoint returns the updated donut object. You can validate the result using zod with the `DonutDto` type from `src/types.ts`
    - If you want to artificially slow down the mutation for testing the pending state, you can add the search param `?slow=2000` to your `PUT` request
      - `2000` is a dely in ms that is added on the server when processing your request. You can use any other number as well (numer is delay in milliseconds)
2. Use you `likeMutation` in `DonutLikeButton`
    - You find more todos in `src/components/DonutLikeButton.tsx`
3. Make sure the cache is updated when the mutation was successful
    - Use `invalidateQueries` in your custom mutation hook in `src/queries.tsx`

# Material

- Mutations with TanStack Query: https://tanstack.com/query/latest/docs/framework/react/guides/mutations
- `useMutation` API: https://tanstack.com/query/latest/docs/framework/react/reference/useMutation
- `useQueryClient`: https://tanstack.com/query/latest/docs/framework/react/reference/useQueryClient
  - Invalidating queries after a mutation: https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations
  - Updating the cache directly `setQueryData`: https://tanstack.com/query/latest/docs/framework/react/guides/updates-from-mutation-responses#immutability

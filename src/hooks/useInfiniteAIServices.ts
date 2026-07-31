import { useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import { aiServiceApi } from "@/services/aiServiceApi";
import type { AIServiceFilter } from "@/types/aiService.type";
import type { SortDirection } from "@/types/jobpost.type";

type Params = {
  search: string;
  filter: AIServiceFilter;
  sortDirection: SortDirection;
  size?: number;
};

export const aiServicesQueryKeys = {
  all: ["ai-services"] as const,
  lists: () => [...aiServicesQueryKeys.all, "list"] as const,
  list: ({ search, filter, sortDirection, size = 10 }: Params) =>
    [
      ...aiServicesQueryKeys.lists(),
      { search, filter, sortDirection, size },
    ] as const,
  detail: (serviceId: number) =>
    [...aiServicesQueryKeys.all, "detail", serviceId] as const,
};

export function useInfiniteAIServices({
  search,
  filter,
  sortDirection,
  size = 10,
}: Params) {
  const query = useInfiniteQuery({
    queryKey: aiServicesQueryKeys.list({ search, filter, sortDirection, size }),
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      aiServiceApi.filterPublicAIServices({
        page: pageParam,
        size,
        sortBy: "serviceId",
        sortDirection,
        search,
        filter: {
          categoryId: filter.categoryId > 0 ? filter.categoryId : null,
          skillIds: filter.skillIds,
          feeFrom: filter.feeFrom > 0 ? filter.feeFrom : null,
          feeTo: filter.feeTo > 0 ? filter.feeTo : null,
          minRating: filter.minRating > 0 ? filter.minRating : null,
        },
      }),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    getNextPageParam: (lastPage) => {
      if (!lastPage.metaData.hasNext) return undefined;
      return lastPage.metaData.page + 1;
    },
  });

  const services = useMemo(
    () => query.data?.pages.flatMap((page) => page.content) ?? [],
    [query.data],
  );

  return {
    ...query,
    services,
  };
}

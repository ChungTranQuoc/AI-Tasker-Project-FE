import { useInfiniteQuery } from "@tanstack/react-query";

import { expertRatingApi } from "@/services/expertRatingApi";

type UseExpertRatingsParams = {
  expertProfileId: number;
  expertServiceId: number;
  rating?: number;
  enabled?: boolean;
  size?: number;
};

export const expertRatingsQueryKeys = {
  list: (
    expertProfileId: number,
    expertServiceId: number,
    rating: number | undefined,
    size: number,
  ) =>
    [
      "expert-public-ratings",
      { expertProfileId, expertServiceId, rating, size },
    ] as const,
};

export function useExpertRatings({
  expertProfileId,
  expertServiceId,
  rating,
  enabled = true,
  size = 8,
}: UseExpertRatingsParams) {
  return useInfiniteQuery({
    queryKey: expertRatingsQueryKeys.list(
      expertProfileId,
      expertServiceId,
      rating,
      size,
    ),
    enabled: enabled && expertProfileId > 0 && expertServiceId > 0,
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      expertRatingApi.filter({
        targetType: "EXPERT_SERVICE",
        expertProfileId,
        expertServiceId,
        minRating: rating ?? 1,
        maxRating: rating ?? 5,
        sortType: "NEWEST",
        page: pageParam,
        size,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.metaData.hasNext ? lastPage.metaData.page + 1 : undefined,
  });
}

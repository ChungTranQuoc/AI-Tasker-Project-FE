import { useInfiniteQuery } from "@tanstack/react-query";

import { expertRatingApi } from "@/services/expertRatingApi";

type UseExpertRatingsParams = {
  expertProfileId: number;
  rating?: number;
  enabled?: boolean;
  size?: number;
};

export const expertRatingsQueryKeys = {
  list: (expertProfileId: number, rating: number | undefined, size: number) =>
    ["expert-public-ratings", { expertProfileId, rating, size }] as const,
};

export function useExpertRatings({
  expertProfileId,
  rating,
  enabled = true,
  size = 8,
}: UseExpertRatingsParams) {
  return useInfiniteQuery({
    queryKey: expertRatingsQueryKeys.list(expertProfileId, rating, size),
    enabled: enabled && expertProfileId > 0,
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      expertRatingApi.filter({
        targetType: "EXPERT_SERVICE",
        expertServiceId: 0,
        expertProfileId,
        projectId: 0,
        minRating: rating ?? 1,
        maxRating: rating ?? 5,
        hasReview: true,
        sortType: "NEWEST",
        page: pageParam,
        size,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.metaData.hasNext ? lastPage.metaData.page + 1 : undefined,
  });
}

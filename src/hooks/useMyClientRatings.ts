import { useQueries } from "@tanstack/react-query";

import { clientServiceRatingQueryKeys } from "@/hooks/useCreateClientServiceRating";
import { clientServiceRatingApi } from "@/services/clientServiceRatingApi";
import type {
  ClientOwnReview,
  ClientRatingRecord,
} from "@/types/clientRating.type";
import type { ClientServiceResponse } from "@/types/aiService.type";

const getRatingTimestamp = (review: ClientOwnReview) => {
  const value = review.rating.updateAt ?? review.rating.createAt;
  return value ? new Date(value).getTime() : 0;
};

export function useMyClientRatings({
  services,
}: {
  services: ClientServiceResponse[];
}) {
  const serviceQueries = useQueries({
    queries: services.map((service) => ({
      queryKey: clientServiceRatingQueryKeys.my(service.serviceId),
      queryFn: () => clientServiceRatingApi.getMy(service.serviceId),
      retry: false,
    })),
  });

  const serviceReviews: ClientOwnReview[] = serviceQueries.flatMap(
    (query, index) => {
      const rating = query.data;
      const service = services[index];
      if (!rating || !service) return [];

      return [
        {
          rating: rating as ClientRatingRecord,
          sourceId: service.serviceId,
          sourceTitle:
            rating.expertServiceName || service.serviceName || "Dịch vụ AI",
          sourceType: "AI_SERVICE" as const,
        },
      ];
    },
  );

  const reviews = [...serviceReviews].sort(
    (left, right) => getRatingTimestamp(right) - getRatingTimestamp(left),
  );
  const allQueries = [...serviceQueries];

  return {
    reviews,
    isLoading: allQueries.some((query) => query.isLoading),
    isError: allQueries.some((query) => query.isError),
    refetch: async () => {
      await Promise.all(allQueries.map((query) => query.refetch()));
    },
  };
}

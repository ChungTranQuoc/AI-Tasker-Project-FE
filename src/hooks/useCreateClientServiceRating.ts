import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { clientServiceRatingApi } from "@/services/clientServiceRatingApi";
import type {
  ClientServiceRatingResponse,
  CreateClientServiceRatingPayload,
} from "@/types/clientServiceRating.type";
import { publicAIServiceAuthorsQueryKey } from "@/hooks/usePublicAIServiceAuthors";
import type { ApiError } from "@/types/ApiError.type";

type CreateClientServiceRatingVariables = {
  serviceId: number;
  payload: CreateClientServiceRatingPayload;
};

export const clientServiceRatingQueryKeys = {
  my: (serviceId: number) => ["client-service-rating", "my", serviceId] as const,
};

const getRatingErrorMessage = (error: ApiError) =>
  error.response?.data?.messages ??
  error.response?.data?.message ??
  "Could not submit your review";

export function useCreateClientServiceRating() {
  const queryClient = useQueryClient();

  return useMutation<
    ClientServiceRatingResponse,
    ApiError,
    CreateClientServiceRatingVariables
  >({
    mutationFn: clientServiceRatingApi.create,
    onSuccess: async (rating, variables) => {
      queryClient.setQueryData(
        clientServiceRatingQueryKeys.my(variables.serviceId),
        rating,
      );
      toast.success("Review submitted successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["expert-public-ratings"],
        }),
        queryClient.invalidateQueries({
          queryKey: publicAIServiceAuthorsQueryKey,
        }),
      ]);
    },
    onError: (error) => {
      toast.error(getRatingErrorMessage(error));
    },
  });
}

export function useMyClientServiceRating(serviceId?: number | null) {
  return useQuery({
    queryKey: clientServiceRatingQueryKeys.my(serviceId ?? 0),
    queryFn: () => clientServiceRatingApi.getMy(serviceId ?? 0),
    enabled: Boolean(serviceId),
    retry: false,
  });
}

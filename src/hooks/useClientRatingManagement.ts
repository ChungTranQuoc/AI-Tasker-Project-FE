import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { clientRatingManagementApi } from "@/services/clientRatingManagementApi";
import type {
  ClientRatingRecord,
  UpdateClientRatingPayload,
} from "@/types/clientRating.type";
import { publicAIServiceAuthorsQueryKey } from "@/hooks/usePublicAIServiceAuthors";
import type { ApiError } from "@/types/ApiError.type";

export const clientRatingManagementQueryKeys = {
  detail: (ratingId: number) => ["client-rating", "detail", ratingId] as const,
};

type UpdateClientRatingVariables = {
  ratingId: number;
  payload: UpdateClientRatingPayload;
};

type DeleteClientRatingVariables = {
  ratingId: number;
  sourceId: number;
  sourceType: "AI_SERVICE" | "PROJECT";
};

const getRatingErrorMessage = (error: ApiError, fallback: string) =>
  error.response?.data?.messages ?? error.response?.data?.message ?? fallback;

const invalidateRatingLists = async (queryClient: ReturnType<typeof useQueryClient>) => {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: ["client-service-rating"] }),
    queryClient.invalidateQueries({ queryKey: ["client-project-rating"] }),
    queryClient.invalidateQueries({ queryKey: ["expert-public-ratings"] }),
    queryClient.invalidateQueries({ queryKey: publicAIServiceAuthorsQueryKey }),
  ]);
};

export function useClientRatingDetails(ratingId?: number | null) {
  return useQuery({
    queryKey: clientRatingManagementQueryKeys.detail(ratingId ?? 0),
    queryFn: () => clientRatingManagementApi.getById(ratingId ?? 0),
    enabled: Boolean(ratingId),
  });
}

export function useUpdateClientRating() {
  const queryClient = useQueryClient();

  return useMutation<ClientRatingRecord, ApiError, UpdateClientRatingVariables>({
    mutationFn: clientRatingManagementApi.update,
    onSuccess: async (rating) => {
      queryClient.setQueryData(
        clientRatingManagementQueryKeys.detail(rating.ratingId),
        rating,
      );
      toast.success("Đã cập nhật đánh giá thành công");
      await invalidateRatingLists(queryClient);
    },
    onError: (error) => {
      toast.error(getRatingErrorMessage(error, "Không thể cập nhật đánh giá của bạn"));
    },
  });
}

export function useDeleteClientRating() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, DeleteClientRatingVariables>({
    mutationFn: ({ ratingId }) => clientRatingManagementApi.remove(ratingId),
    onSuccess: async (_, variables) => {
      queryClient.removeQueries({
        queryKey: clientRatingManagementQueryKeys.detail(variables.ratingId),
      });
      toast.success("Đã xóa đánh giá thành công");
      await invalidateRatingLists(queryClient);
    },
    onError: (error) => {
      toast.error(getRatingErrorMessage(error, "Không thể xóa đánh giá của bạn"));
    },
  });
}

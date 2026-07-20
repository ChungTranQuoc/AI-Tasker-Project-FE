import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { clientProjectRatingApi } from "@/services/clientProjectRatingApi";
import type {
  ClientProjectRatingResponse,
  CreateClientProjectRatingPayload,
} from "@/types/clientProjectRating.type";
import type { ApiError } from "@/types/ApiError.type";

export const clientProjectRatingQueryKeys = {
  my: (projectId: number) => ["client-project-rating", "my", projectId] as const,
};

type CreateClientProjectRatingVariables = {
  projectId: number;
  payload: CreateClientProjectRatingPayload;
};

const getProjectRatingErrorMessage = (error: ApiError) =>
  error.response?.data?.messages ??
  error.response?.data?.message ??
  "Could not submit your review";

export function useMyClientProjectRating(projectId?: number | null) {
  return useQuery({
    queryKey: clientProjectRatingQueryKeys.my(projectId ?? 0),
    queryFn: () => clientProjectRatingApi.getMy(projectId ?? 0),
    enabled: Boolean(projectId),
    retry: false,
  });
}

export function useCreateClientProjectRating() {
  const queryClient = useQueryClient();

  return useMutation<
    ClientProjectRatingResponse,
    ApiError,
    CreateClientProjectRatingVariables
  >({
    mutationFn: clientProjectRatingApi.create,
    onSuccess: async (rating, variables) => {
      queryClient.setQueryData(
        clientProjectRatingQueryKeys.my(variables.projectId),
        rating,
      );
      toast.success("Expert review submitted successfully");
      await queryClient.invalidateQueries({
        queryKey: ["expert-public-ratings"],
      });
    },
    onError: (error) => {
      toast.error(getProjectRatingErrorMessage(error));
    },
  });
}

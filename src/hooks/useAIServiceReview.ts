import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { aiServiceApi } from "@/services/aiServiceApi";
import type { ApiError } from "@/types/ApiError.type";
import type { AIService } from "@/types/aiService.type";

export const adminAIServiceReviewQueryKey = [
  "admin",
  "ai-service-reviews",
] as const;

export const myAIServiceQueryKey = ["my-ai-services"] as const;

const getAIServiceReviewErrorMessage = (error: ApiError, fallback: string) =>
  error.response?.data?.messages ?? error.response?.data?.message ?? fallback;

export function useAdminAIServiceReviewQueue() {
  return useQuery({
    queryKey: adminAIServiceReviewQueryKey,
    queryFn: aiServiceApi.getAdminReviewQueue,
  });
}

export function useApproveAIService() {
  const queryClient = useQueryClient();

  return useMutation<AIService, ApiError, number>({
    mutationFn: aiServiceApi.approveAIService,
    onSuccess: async () => {
      toast.success("Đã phê duyệt dịch vụ AI");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: adminAIServiceReviewQueryKey,
        }),
        queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: myAIServiceQueryKey }),
      ]);
    },
    onError: (error) => {
      toast.error(
        getAIServiceReviewErrorMessage(error, "Phê duyệt dịch vụ AI thất bại"),
      );
    },
  });
}

export function useRejectAIService() {
  const queryClient = useQueryClient();

  return useMutation<
    AIService,
    ApiError,
    { serviceId: number; rejectionReason: string }
  >({
    mutationFn: aiServiceApi.rejectAIService,
    onSuccess: async () => {
      toast.success("Đã từ chối dịch vụ AI");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: adminAIServiceReviewQueryKey,
        }),
        queryClient.invalidateQueries({ queryKey: myAIServiceQueryKey }),
      ]);
    },
    onError: (error) => {
      toast.error(
        getAIServiceReviewErrorMessage(error, "Từ chối dịch vụ AI thất bại"),
      );
    },
  });
}

export function useResubmitAIService() {
  const queryClient = useQueryClient();

  return useMutation<AIService, ApiError, number>({
    mutationFn: aiServiceApi.resubmitAIService,
    onSuccess: async () => {
      toast.success("Đã gửi dịch vụ AI để xét duyệt");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: myAIServiceQueryKey }),
        queryClient.invalidateQueries({
          queryKey: adminAIServiceReviewQueryKey,
        }),
      ]);
    },
    onError: (error) => {
      toast.error(
        getAIServiceReviewErrorMessage(
          error,
          "Gửi lại dịch vụ AI thất bại",
        ),
      );
    },
  });
}

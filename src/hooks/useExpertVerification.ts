import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { expertVerificationApi } from "@/services/expertVerificationApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  ExpertVerificationResponse,
  RejectExpertVerificationRequest,
  ResubmitExpertCertificateRequest,
} from "@/types/expert-verification.type";

export const submittedExpertVerificationsQueryKey = [
  "admin",
  "expert-verifications",
  "đã gửi",
] as const;

function getVerificationErrorMessage(error: ApiError, fallback: string) {
  return (
    error.response?.data?.messages ??
    error.response?.data?.message ??
    fallback
  );
}

export function useSubmittedExpertVerifications() {
  return useQuery({
    queryKey: submittedExpertVerificationsQueryKey,
    queryFn: expertVerificationApi.getSubmitted,
  });
}

export function useApproveExpertVerification() {
  const queryClient = useQueryClient();

  return useMutation<ExpertVerificationResponse, ApiError, number>({
    mutationFn: expertVerificationApi.approve,
    onSuccess: async () => {
      toast.success("Đã phê duyệt xác minh chuyên gia");
      await queryClient.invalidateQueries({
        queryKey: submittedExpertVerificationsQueryKey,
      });
    },
    onError: (error) => {
      toast.error(
        getVerificationErrorMessage(error, "Phê duyệt xác minh thất bại"),
      );
    },
  });
}

export function useRejectExpertVerification() {
  const queryClient = useQueryClient();

  return useMutation<
    ExpertVerificationResponse,
    ApiError,
    RejectExpertVerificationRequest & { verificationId: number }
  >({
    mutationFn: expertVerificationApi.reject,
    onSuccess: async () => {
      toast.success("Đã từ chối xác minh chuyên gia");
      await queryClient.invalidateQueries({
        queryKey: submittedExpertVerificationsQueryKey,
      });
    },
    onError: (error) => {
      toast.error(
        getVerificationErrorMessage(error, "Từ chối xác minh thất bại"),
      );
    },
  });
}

export function useResubmitExpertCertificate() {
  const queryClient = useQueryClient();

  return useMutation<
    ExpertVerificationResponse,
    ApiError,
    ResubmitExpertCertificateRequest
  >({
    mutationFn: expertVerificationApi.resubmit,
    onSuccess: async () => {
      toast.success("Đã gửi lại chứng chỉ");
      await queryClient.invalidateQueries({ queryKey: ["expert-profile"] });
    },
    onError: (error) => {
      toast.error(
        getVerificationErrorMessage(error, "Gửi lại chứng chỉ thất bại"),
      );
    },
  });
}

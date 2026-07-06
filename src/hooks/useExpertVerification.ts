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
  "submitted",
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
      toast.success("Expert verification approved");
      await queryClient.invalidateQueries({
        queryKey: submittedExpertVerificationsQueryKey,
      });
    },
    onError: (error) => {
      toast.error(
        getVerificationErrorMessage(error, "Failed to approve verification"),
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
      toast.success("Expert verification rejected");
      await queryClient.invalidateQueries({
        queryKey: submittedExpertVerificationsQueryKey,
      });
    },
    onError: (error) => {
      toast.error(
        getVerificationErrorMessage(error, "Failed to reject verification"),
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
      toast.success("Certificate resubmitted");
      await queryClient.invalidateQueries({ queryKey: ["expert-profile"] });
    },
    onError: (error) => {
      toast.error(
        getVerificationErrorMessage(error, "Failed to resubmit certificate"),
      );
    },
  });
}

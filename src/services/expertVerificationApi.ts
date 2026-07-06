import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  ExpertVerificationResponse,
  RejectExpertVerificationRequest,
  ResubmitExpertCertificateRequest,
} from "@/types/expert-verification.type";

export const expertVerificationApi = {
  getSubmitted: async (): Promise<ExpertVerificationResponse[]> => {
    const response = await api.get<APIResponse<ExpertVerificationResponse[]>>(
      "/admin/expert-verifications/submitted",
    );

    return response.data.result ?? [];
  },

  approve: async (
    verificationId: number,
  ): Promise<ExpertVerificationResponse> => {
    const response = await api.patch<APIResponse<ExpertVerificationResponse>>(
      `/admin/expert-verifications/${verificationId}/approve`,
    );

    return response.data.result;
  },

  reject: async ({
    verificationId,
    reason,
  }: RejectExpertVerificationRequest & {
    verificationId: number;
  }): Promise<ExpertVerificationResponse> => {
    const response = await api.patch<APIResponse<ExpertVerificationResponse>>(
      `/admin/expert-verifications/${verificationId}/reject`,
      { reason },
    );

    return response.data.result;
  },

  resubmit: async (
    payload: ResubmitExpertCertificateRequest,
  ): Promise<ExpertVerificationResponse> => {
    const response = await api.patch<APIResponse<ExpertVerificationResponse>>(
      "/expert/verification/resubmit",
      payload,
    );

    return response.data.result;
  },
};

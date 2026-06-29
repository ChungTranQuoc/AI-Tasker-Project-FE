import api from "@/configs/api";
import type {
  ExpertApplicationResponse,
  JobPostApplicationsResponse,
  SubmitJobApplicationVariables,
} from "@/types/application.type";
import type { APIResponse } from "@/types/auth";

export const applicationApi = {
  /**
   * Gửi application của expert cho một job post.
   */
  submitApplication: async ({
    jobPostId,
    payload,
  }: SubmitJobApplicationVariables): Promise<ExpertApplicationResponse> => {
    const response = await api.post<APIResponse<ExpertApplicationResponse>>(
      `/applications/job-posts/${jobPostId}/applications`,
      payload,
    );
    return response.data.result;
  },

  /**
   * Lấy toàn bộ application thuộc một job post mà client đang sở hữu.
   */
  getJobPostApplications: async (
    jobPostId: number,
  ): Promise<JobPostApplicationsResponse> => {
    const response = await api.get<APIResponse<JobPostApplicationsResponse>>(
      `/applications/job-posts/${jobPostId}/applications`,
    );
    return response.data.result ?? [];
  },

  unlockProposal: async (
    proposalId: number,
  ): Promise<ExpertApplicationResponse> => {
    const response = await api.post<APIResponse<ExpertApplicationResponse>>(
      `/applications/proposals/${proposalId}/unlock`,
    );
    return response.data.result;
  },
};

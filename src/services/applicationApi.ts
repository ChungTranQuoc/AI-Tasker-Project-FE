import api from "@/configs/api";
import type { ExpertApplicationResponse, SubmitJobApplicationVariables } from "@/types/application.type";
import type { APIResponse } from "@/types/auth";


export const applicationApi = {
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
};
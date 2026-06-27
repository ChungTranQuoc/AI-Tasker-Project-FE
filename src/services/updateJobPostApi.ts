import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { CreateJobPostPayload, JobPost } from "@/types/jobpost.type";

export const updateJobPostApi = {
  updateJobPost: async (
    jobPostId: number,
    payload: CreateJobPostPayload,
  ): Promise<JobPost> => {
    const res = await api.put<APIResponse<JobPost>>(
      `/job-posts/updateJobPost/${jobPostId}`,
      payload,
    );

    return res.data.result;
  },
};

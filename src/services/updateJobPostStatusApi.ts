import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { JobPost } from "@/types/jobpost.type";

export const updateJobPostStatusApi = {
  hideJobPost: async (jobPostId: number): Promise<JobPost> => {
    const res = await api.put<APIResponse<JobPost>>(
      `/job-posts/hiddenjobpost/${jobPostId}`,
    );

    return res.data.result;
  },
};

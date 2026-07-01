import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";

export const deleteJobPostApi = {
  deleteJobPost: async (jobPostId: number): Promise<void> => {
    await api.delete<APIResponse<void>>(`/job-posts/${jobPostId}`);
  },
};

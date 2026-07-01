import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { JobPost, JobPostStatus } from "@/types/jobpost.type";

export type EditableJobPostStatus = Extract<
  JobPostStatus,
  "OPEN" | "HIDDEN" | "CLOSED" | "CANCELED"
>;

type UpdateJobPostStatusPayload = {
  jobPostId: number;
  jobPostStatus: EditableJobPostStatus;
};

export const updateJobPostStatusApi = {
  updateStatus: async ({
    jobPostId,
    jobPostStatus,
  }: UpdateJobPostStatusPayload): Promise<JobPost> => {
    const res = await api.patch<APIResponse<JobPost>>(
      `/job-posts/${jobPostId}/status`,
      null,
      {
        params: { jobPostStatus },
      },
    );

    return res.data.result;
  },

  hideJobPost: async (jobPostId: number): Promise<JobPost> => {
    return updateJobPostStatusApi.updateStatus({
      jobPostId,
      jobPostStatus: "HIDDEN",
    });
  },
};

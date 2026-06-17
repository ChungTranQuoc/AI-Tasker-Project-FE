import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { JobPost, JobPostFilterRequest} from "@/types/jobpost.type";
import type { PaginationResult } from "@/types/pagination.type";
import type { CreateJobPostFormValues } from "@/validation/createJobPost";

export type JobPostDraft = CreateJobPostFormValues & {
  skills?: Array<{ skillId: number }>;
};

type JobPostDraftResponse = APIResponse<JobPostDraft> | JobPostDraft;

export const jobPostApi = {
  createJobPost: async (payload: CreateJobPostFormValues) => {
    const res = await api.post<APIResponse<unknown>>(
      "/job-posts/client/draft",
      payload,
    );
    return res.data;
  },

  createJobPostByAIDraft: async (
    payload: CreateJobPostFormValues,
  ): Promise<JobPostDraftResponse> => {
    const res = await api.post<APIResponse<JobPostDraft>>(
      "/job-posts/ai/draft",
      payload,
    );

    return res.data.result;
  },

  filterPublicJobposts: async ( payload: JobPostFilterRequest ) => {
    const res = await api.post<APIResponse<PaginationResult<JobPost>>>(
      "/job-posts/public/filter",
      payload,
    );
    return res.data.result;
  },
};

import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  CreateJobPostAiDraftPayload,
  CreateJobPostPayload,
  JobPost,
  JobPostDraft,
  JobPostFilterRequest,
} from "@/types/jobpost.type";
import type { PaginationResult } from "@/types/pagination.type";

type JobPostDraftResponse = APIResponse<JobPostDraft> | JobPostDraft;

export const jobPostApi = {
  createJobPost: async (payload: CreateJobPostPayload) => {
    const res = await api.post<APIResponse<unknown>>(
      "/job-posts/client/draft",
      payload,
    );
    return res.data;
  },

  createJobPostByAIDraft: async (
    payload: CreateJobPostAiDraftPayload,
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

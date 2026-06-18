import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { MyJobPost } from "@/types/myJobPost.type";

export const myJobPostApi = {
  getMyJobPosts: async (): Promise<MyJobPost[]> => {
    const res = await api.get<APIResponse<MyJobPost[]>>(
      "/job-posts/lastJobpost/myJobPost",
    );

    return res.data.result ?? [];
  },
};

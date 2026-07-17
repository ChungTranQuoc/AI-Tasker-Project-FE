import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  AdminJobPostFilterRequest,
  AdminJobPostPage,
} from "@/features/admin/content-moderation/types/adminContentModeration.type";

export const filterJobPosts = async (
  payload: AdminJobPostFilterRequest,
): Promise<AdminJobPostPage> => {
  const res = await api.post<APIResponse<AdminJobPostPage>>(
    "/admin/content/job-posts/filter",
    payload,
  );
  return res.data.result;
};

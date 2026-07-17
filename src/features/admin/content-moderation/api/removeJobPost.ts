import api from "@/configs/api";
import type { JobPost } from "@/types/jobpost.type";
import type { APIResponse } from "@/types/auth";
import type { AdminContentModerationPayload } from "@/features/admin/content-moderation/types/adminContentModeration.type";

export const removeJobPost = async ({
  jobPostId,
  payload,
}: {
  jobPostId: number;
  payload: AdminContentModerationPayload;
}): Promise<JobPost> => {
  const res = await api.patch<APIResponse<JobPost>>(
    `/admin/content/job-posts/${jobPostId}/remove`,
    payload,
  );
  return res.data.result;
};

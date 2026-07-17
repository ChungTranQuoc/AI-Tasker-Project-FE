import api from "@/configs/api";
import type { AIService } from "@/types/aiService.type";
import type { APIResponse } from "@/types/auth";
import type { AdminContentModerationPayload } from "@/features/admin/content-moderation/types/adminContentModeration.type";

export const removeAIService = async ({
  serviceId,
  payload,
}: {
  serviceId: number;
  payload: AdminContentModerationPayload;
}): Promise<AIService> => {
  const res = await api.patch<APIResponse<AIService>>(
    `/admin/content/ai-services/${serviceId}/remove`,
    payload,
  );
  return res.data.result;
};

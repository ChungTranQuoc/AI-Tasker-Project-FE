import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  AdminAIServiceFilterRequest,
  AdminAIServicePage,
} from "@/features/admin/content-moderation/types/adminContentModeration.type";

export const filterAIServices = async (
  payload: AdminAIServiceFilterRequest,
): Promise<AdminAIServicePage> => {
  const res = await api.post<APIResponse<AdminAIServicePage>>(
    "/admin/content/ai-services/filter",
    payload,
  );
  return res.data.result;
};

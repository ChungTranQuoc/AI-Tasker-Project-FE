import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { AIService, AIServiceStatus } from "@/types/aiService.type";

export type EditableAIServiceStatus = Extract<
  AIServiceStatus,
  "OPEN" | "CLOSED" | "DELETED"
>;

type UpdateAIServiceStatusPayload = {
  serviceId: number;
  serviceStatus: EditableAIServiceStatus;
};

export const updateAIServiceStatusApi = {
  updateStatus: async ({
    serviceId,
    serviceStatus,
  }: UpdateAIServiceStatusPayload): Promise<AIService> => {
    const res = await api.patch<APIResponse<AIService>>(
      `/expert-Service/${serviceId}/status`,
      null,
      {
        params: { serviceStatus },
      },
    );

    return res.data.result;
  },
};

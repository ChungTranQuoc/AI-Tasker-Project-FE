import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";

export const deleteAIServiceApi = {
  deleteAIService: async (serviceId: number): Promise<string> => {
    const res = await api.delete<APIResponse<string>>(
      `/expert-Service/${serviceId}`,
    );

    return res.data.result;
  },
};

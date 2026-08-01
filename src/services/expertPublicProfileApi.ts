import api from "@/configs/api";
import type { ExpertProfile } from "@/models/expertProfile";
import type { APIResponse } from "@/types/auth";

export const expertPublicProfileApi = {
  getById: async (expertProfileId: number): Promise<ExpertProfile> => {
    const response = await api.get<APIResponse<ExpertProfile>>(
      `/expert-profiles/public/${expertProfileId}`,
    );

    return response.data.result;
  },
};

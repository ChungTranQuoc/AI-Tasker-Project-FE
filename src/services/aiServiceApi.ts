import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Skill } from "@/types/skill";
import type { CreateAIServiceFormValues } from "@/validation/createAIService";

export type AIServiceResponse = {
  serviceName: string;
  serviceDescription: string;
  serviceFee: number;
  serviceImage: string;
  videoDemo: string;
  serviceStatus: string;
  category: {
    categoryId: number;
    categoryName: string;
    slug: string;
    description: string;
  };
  skills: Skill[];
};

export const aiServiceApi = {
  createAIService: async (
    payload: CreateAIServiceFormValues,
  ): Promise<AIServiceResponse> => {
    const res = await api.post<APIResponse<AIServiceResponse>>(
      "/expert-Service/Creatservice",
      payload,
    );

    return res.data.result;
  },
};

import api from "@/configs/api";
import type { AIService } from "@/types/aiService.type";
import type { APIResponse } from "@/types/auth";
import type { Category } from "@/types/category";
import type { Skill } from "@/types/skill";
import type { CreateAIServiceFormValues } from "@/validation/createAIService";

export type AIServiceResponse = {
  serviceName: string;
  serviceDescription: string;
  serviceFee: number;
  currency?: string;
  serviceImage: string;
  videoDemo: string;
  serviceStatus: string;
  category: Category;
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

  getPublicAIServices: async (): Promise<AIService[]> => {
    const res = await api.get<APIResponse<AIService[]>>(
      "/expert-Service/public",
    );

    return res.data.result ?? [];
  },

  getMyAIServices: async (): Promise<AIService[]> => {
    const res = await api.get<APIResponse<AIService[]>>(
      "/expert-Service/my",
    );

    return res.data.result ?? [];
  },
};

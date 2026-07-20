import api from "@/configs/api";
import type {
  ClientProjectRatingResponse,
  CreateClientProjectRatingPayload,
} from "@/types/clientProjectRating.type";
import type { APIResponse } from "@/types/auth";
import { isAxiosError } from "axios";

export const clientProjectRatingApi = {
  getMy: async (projectId: number): Promise<ClientProjectRatingResponse | null> => {
    try {
      const response = await api.get<
        APIResponse<ClientProjectRatingResponse | null>
      >(`/ratings/projects/${projectId}/my`);

      return response.data.result ?? null;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return null;
      throw error;
    }
  },

  create: async ({
    projectId,
    payload,
  }: {
    projectId: number;
    payload: CreateClientProjectRatingPayload;
  }): Promise<ClientProjectRatingResponse> => {
    const response = await api.post<APIResponse<ClientProjectRatingResponse>>(
      `/ratings/projects/${projectId}/expert`,
      payload,
    );

    return response.data.result;
  },
};

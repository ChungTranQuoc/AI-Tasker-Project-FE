import api from "@/configs/api";
import type {
  ClientServiceRatingResponse,
  CreateClientServiceRatingPayload,
} from "@/types/clientServiceRating.type";
import type { APIResponse } from "@/types/auth";
import { isAxiosError } from "axios";

export const clientServiceRatingApi = {
  getMy: async (serviceId: number): Promise<ClientServiceRatingResponse | null> => {
    try {
      const response = await api.get<
        APIResponse<ClientServiceRatingResponse | null>
      >(`/ratings/expert-services/${serviceId}/my`);

      return response.data.result ?? null;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return null;
      throw error;
    }
  },

  create: async ({
    serviceId,
    payload,
  }: {
    serviceId: number;
    payload: CreateClientServiceRatingPayload;
  }): Promise<ClientServiceRatingResponse> => {
    const response = await api.post<APIResponse<ClientServiceRatingResponse>>(
      `/ratings/expert-services/${serviceId}`,
      payload,
    );

    return response.data.result;
  },
};

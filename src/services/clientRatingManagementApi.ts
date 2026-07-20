import api from "@/configs/api";
import type {
  ClientRatingRecord,
  UpdateClientRatingPayload,
} from "@/types/clientRating.type";
import type { APIResponse } from "@/types/auth";

export const clientRatingManagementApi = {
  getById: async (ratingId: number): Promise<ClientRatingRecord> => {
    const response = await api.get<APIResponse<ClientRatingRecord>>(
      `/ratings/${ratingId}`,
    );

    return response.data.result;
  },

  update: async ({
    ratingId,
    payload,
  }: {
    ratingId: number;
    payload: UpdateClientRatingPayload;
  }): Promise<ClientRatingRecord> => {
    const response = await api.patch<APIResponse<ClientRatingRecord>>(
      `/ratings/${ratingId}`,
      payload,
    );

    return response.data.result;
  },

  remove: async (ratingId: number): Promise<string> => {
    const response = await api.delete<APIResponse<string>>(
      `/ratings/${ratingId}`,
    );

    return response.data.result;
  },
};

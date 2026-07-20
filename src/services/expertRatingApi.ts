import api from "@/configs/api";
import type {
  ExpertRatingFilterRequest,
  ExpertRatingPage,
} from "@/types/expertRating.type";
import type { APIResponse } from "@/types/auth";

export const expertRatingApi = {
  filter: async (
    payload: ExpertRatingFilterRequest,
  ): Promise<ExpertRatingPage> => {
    const response = await api.post<APIResponse<ExpertRatingPage>>(
      "/ratings/filter",
      payload,
    );

    return response.data.result;
  },
};

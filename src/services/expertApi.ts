import api from "@/configs/api";
import type { ExpertProfile } from "@/models/expertProfile";
import type { APIResponse } from "@/types/auth";
import type { ExpertRegisterRequest, UpdateExpertProfileRequest } from "@/types/expert.type";

export const expertRegisterApi = async (data: ExpertRegisterRequest) => {
  const response = await api.post<APIResponse<ExpertProfile>>(
    "/auth/register/expert",
    data,
  );

  return response.data.result;
};


export const updateExpertProfileApi = async (
  id: number,
  data: UpdateExpertProfileRequest,
) => {
  const response = await api.put<APIResponse<ExpertProfile>>(
    `/expert-profiles/${id}`,
    data,
  );

  return response.data.result;
};

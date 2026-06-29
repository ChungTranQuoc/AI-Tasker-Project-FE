import api from "@/configs/api";
import type { ExpertProfile } from "@/models/expertProfile";
import type { User } from "@/models/user";
import type { APIResponse } from "@/types/auth";
import type { ExpertRegisterRequest, UpdateExpertProfileRequest } from "@/types/expert.type";

export const expertRegisterApi = async (data: ExpertRegisterRequest) => {
  const response = await api.post<APIResponse<ExpertProfile>>(
    "/auth/register/expert",
    data,
    {
      headers: {
        Authorization: undefined,
      },
    },
  );

  return response.data.result;
};


export const getExpertProfileApi = async (id: number) => {
  const response = await api.get<APIResponse<ExpertProfile>>(
    `/expert-profiles/${id}`,
  );

  return response.data.result;
};
export const updateExpertProfileApi = async (
  id: number,
  data: UpdateExpertProfileRequest,
) => {
  const response = await api.put<APIResponse<User>>(
    `/expert-profiles/${id}`,
    data,
  );

  return response.data.result;
};

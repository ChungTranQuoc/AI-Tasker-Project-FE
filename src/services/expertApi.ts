import api from "@/configs/api";
import type { ExpertProfile } from "@/models/expertProfile";
import type { APIReponse } from "@/types/auth";
import type { ExpertRegisterRequest } from "@/types/expert.type";

export const expertRegisterApi = async (data: ExpertRegisterRequest) => {
  const response = await api.post<APIReponse<ExpertProfile>>(
    "/auth/register/expert",
    data,
  );

  return response.data.result;
};
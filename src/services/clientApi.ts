import api from "@/configs/api";
import type { clientProfile } from "@/models/clientProfile";
import type { User } from "@/models/user";
import type { APIResponse } from "@/types/auth";
import type { ClientRegisterRequest, UpdateClientProfileRequest } from "@/types/client.type";

export const getClientProfile = async (id: number) => {
  const response = await api.get<APIResponse<clientProfile>>(
    `/client-profiles/${id}`,
  );
  return response.data.result;
};
export const clientRegisterApi = async (data: ClientRegisterRequest) => {
  const response = await api.post<APIResponse<clientProfile>>("/auth/register/client", data);
  return response.data.result;
};


export const updateClientProfileApi = async (
  id: number,
  data: UpdateClientProfileRequest,
) => {
  const response = await api.put<APIResponse<User>>(
    `/client-profiles/${id}`,
    data,
  );

  return response.data.result;
};
  

import api from "@/configs/api";
import type { clientProfile } from "@/models/clientProfile";
import type { APIReponse } from "@/types/auth";
import type { ClientRegisterRequest, UpdateClientProfileRequest } from "@/types/client.type";

export const getClientProfile = async (id: number) => {
  const response = await api.get<APIReponse<clientProfile>>(
    `/client-profiles/${id}`,
  );
  return response.data.result;
};
export const clientRegisterApi = async (data: ClientRegisterRequest) => {
  const response = await api.post<APIReponse<clientProfile>>("/auth/register/client", data);
  return response.data.result;
};


export const updateClientProfileApi = async (
  id: number,
  data: UpdateClientProfileRequest,
) => {
  const response = await api.put<APIReponse<clientProfile>>(
    `/client-profiles/${id}`,
    data,
  );

  return response.data.result;
};
  
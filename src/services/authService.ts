import api from "@/configs/api";
import type {
  APIResponse,
  AuthenticationResponse,
  LoginRequest,
} from "@/types/auth";

export const authLogin = async (
  data: LoginRequest,
): Promise<AuthenticationResponse> => {
  const response = await api.post<APIResponse<AuthenticationResponse>>(
    "/auth/login",
    data,
  );

  return response.data.result;
};

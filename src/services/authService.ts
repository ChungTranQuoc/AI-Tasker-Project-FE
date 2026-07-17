import api from "@/configs/api";
import type {
  APIResponse,
  AuthenticationResponse,
  ForgotPasswordRequest,
  LoginRequest,
  ResetPasswordRequest,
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

export const authForgotPassword = async (
  data: ForgotPasswordRequest,
): Promise<void> => {
  await api.post<APIResponse<null>>("/auth/forgot-password", data);
};

export const authResetPassword = async (
  data: ResetPasswordRequest,
): Promise<void> => {
  await api.post<APIResponse<null>>("/auth/reset-password", data);
};

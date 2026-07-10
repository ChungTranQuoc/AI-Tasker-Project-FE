import type { GoogleAuthIntent } from "@/components/Auth/googleAuth.constants";
import api from "@/configs/api";
import type { APIResponse, AuthenticationResponse } from "@/types/auth";
import type { ClientRegisterRequest } from "@/types/client.type";
import type { ExpertRegisterRequest } from "@/types/expert.type";

export const GOOGLE_REGISTER_PROFILE_KEY = "googleRegisterProfile";
export const GOOGLE_CLIENT_REGISTER_DRAFT_KEY = "googleClientRegisterDraft";
export const GOOGLE_EXPERT_REGISTER_DRAFT_KEY = "googleExpertRegisterDraft";

export type GoogleTokenPayload = {
  accessToken: string;
};

export type GoogleRegisterProfile = {
  accessToken: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  intent: GoogleAuthIntent;
};

export type GoogleClientRegisterRequest = Omit<
  ClientRegisterRequest,
  "email"
> &
  GoogleTokenPayload;

export type GoogleExpertRegisterRequest = Omit<
  ExpertRegisterRequest,
  "email"
> &
  GoogleTokenPayload;

export const googleLoginApi = async (
  data: GoogleTokenPayload,
): Promise<AuthenticationResponse> => {
  const response = await api.post<APIResponse<AuthenticationResponse>>(
    "/auth/login/supabase/google",
    data,
  );

  return response.data.result;
};

export const googleClientRegisterApi = async (
  data: GoogleClientRegisterRequest,
): Promise<AuthenticationResponse> => {
  const response = await api.post<APIResponse<AuthenticationResponse>>(
    "/auth/register/client/supabase/google",
    data,
  );

  return response.data.result;
};

export const googleExpertRegisterApi = async (
  data: GoogleExpertRegisterRequest,
): Promise<AuthenticationResponse> => {
  const response = await api.post<APIResponse<AuthenticationResponse>>(
    "/auth/register/expert/supabase/google",
    data,
  );

  return response.data.result;
};

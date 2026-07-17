import type { User } from "@/models/user";

export interface LoginRequest {

    username: string,
    password: string
}

export interface ForgotPasswordRequest {
    email: string
}

export interface ResetPasswordRequest {
    email: string,
    otp: string,
    newPassword: string
}

export interface AuthResponse {
    accessToken: string,
    refreshToken: string
}

export interface AuthenticationResponse {
    auth: AuthResponse,
    currentUser: User
}

export interface APIResponse<T>{

    code: number,
    message?: string,
    messages?: string,
    result: T,
}

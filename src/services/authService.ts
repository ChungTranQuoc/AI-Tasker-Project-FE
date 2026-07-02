import api from "@/configs/api";
import type { APIResponse, LoginRequest, AuthenticationResponse } from "@/types/auth";

// API đăng nhập.
export const authLogin = async (data : LoginRequest) : Promise<AuthenticationResponse> => {
  const response = await api.post<APIResponse<AuthenticationResponse>>("/auth/login", data, {
    // Cho phép trình duyệt nhận và gửi cookie từ BE, dùng cho refreshToken dạng HttpOnly Cookie.
  });

  // Nếu cần có thể lấy accessToken trong response rồi lưu vào trình duyệt.
  // Hiện không cần vì accessToken đã được lưu ở luồng đăng nhập.
//   localStorage.setItem("accessToken", response.data.result.accessToken);
  return response.data.result;
}

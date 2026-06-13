import api from "@/configs/api";
import type { APIResponse, LoginRequest, AuthenticationResponse } from "@/types/auth";

//api login
export const authLogin = async (data : LoginRequest) : Promise<AuthenticationResponse> => {
  const response = await api.post<APIResponse<AuthenticationResponse>>("/auth/login", data, {
    //Cho phép browser nhận và gửi cookie từ backend. => dùng cho refreshToken dạng HttpOnly Cookie.
    withCredentials: true,
  });

  //Nghĩa là lấy accessToken trong response rồi lưu vào trình duyệt.
  //không cần vì đã lưu accToken bên chỗ login rồi
//   localStorage.setItem("accessToken", response.data.result.accessToken);
  return response.data.result;
}

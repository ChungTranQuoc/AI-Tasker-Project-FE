import api from "@/configs/api";
import type { User } from "@/models/user";
import type { APIResponse, LoginRequest } from "@/types/auth";

//api login
export const authLogin = async (data : LoginRequest) : Promise<User> => {
  const response = await api.post<APIResponse<User>>("/auth/login", data, {
    //Cho phép browser nhận và gửi cookie từ backend. => dùng cho refreshToken dạng HttpOnly Cookie.
    withCredentials: true,
  });

  //Nghĩa là lấy accessToken trong response rồi lưu vào trình duyệt.
  //không cần vì đã lưu accToken bên chỗ login rồi
//   localStorage.setItem("accessToken", response.data.result.accessToken);
  return response.data.result;
}

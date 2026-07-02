import { ROUTES } from "@/models/routePath";
import { clearAuth } from "@/redux/features/authSlice";
import { clearCurrentUser } from "@/redux/features/currentUserSlice";
import { persistor, store } from "@/redux/store";
import axios, { type AxiosError, type AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const isPublicAuthEndpoint = (url?: string) => {
  if (!url) return false;

  return url.startsWith("/auth/") || url.includes("/api/auth/");
};

api.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("accessToken");

    if (isPublicAuthEndpoint(config.url)) {
      const headers = config.headers as
        | (typeof config.headers & { delete?: (name: string) => void })
        | undefined;

      if (typeof headers?.delete === "function") {
        headers.delete("Authorization");
      } else if (headers) {
        delete headers.Authorization;
      }

      return config;
    }

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },

  function (error) {
    return Promise.reject(error);
  },
);

//========= kiểm tra refresh token===========
let isRefreshing = false; // Đánh dấu hiện tại có đang gọi API refresh token hay không.
let failedQueue: any[] = []; // Lưu danh sách yêu cầu bị lỗi 401 trong hàng đợi.

//--------hàm xử lý hàng chờ----------------------
const processQueue = (error: any, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error)
      prom.reject(error); // Yêu cầu đang chờ sẽ bị từ chối.
    else prom.resolve(token); // Tất cả yêu cầu đang chờ sẽ được tiếp tục với token mới.
  });
  failedQueue = [];
};

const redirectToLogin = async () => {
  store.dispatch(clearAuth());
  store.dispatch(clearCurrentUser());
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  delete api.defaults.headers.common["Authorization"];
  await persistor.flush();
  window.location.replace(`${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`);
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // Kiểm tra token hết hạn (401 + thông báo "Expired token!").
    if (
      error.response?.data?.code === 401 &&
      error.response?.data?.messages === "Expired token!" &&
      !originalRequest._retry // Chặn việc refresh token lặp vô hạn.
    ) {
      if (isRefreshing) {
        // Nếu refresh đang diễn ra, xếp yêu cầu này vào hàng chờ.
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers)
              originalRequest.headers["Authorization"] = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }
      originalRequest._retry = true;
      isRefreshing = true;
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("No refresh token found");

        // Gửi yêu cầu refresh token.
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/refresh`,
          {
            token: refreshToken,
          },
        );

        const { accessToken: newToken, refreshToken: newRefreshToken } =
          res.data.result;

        // Lưu lại token mới.
        localStorage.setItem("accessToken", newToken);
        localStorage.setItem("refreshToken", newRefreshToken);

        // Cập nhật header mặc định cho axios.
        api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        processQueue(null, newToken);

        // Gửi lại yêu cầu cũ.
        if (originalRequest.headers)
          originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest);

        // Nếu có lỗi thì cho đăng nhập lại.
      } catch (refreshError) {
        processQueue(refreshError, null);
        toast.error("Phiên đã hết hạn, vui lòng đăng nhập lại");
        await redirectToLogin();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  },
);

export default api;

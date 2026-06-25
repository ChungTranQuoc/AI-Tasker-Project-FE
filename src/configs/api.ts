import { ROUTES } from "@/models/routePath";
import { clearAuth } from "@/redux/features/authSlice";
import { clearCurrentUser } from "@/redux/features/currentUserSlice";
import { persistor, store } from "@/redux/store";
import axios, { type AxiosError, type AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },

  function (error) {
    return Promise.reject(error);
  },
);

//========= check refresh token===========
let isRefreshing = false; //đánh dấu hiện tại có đang gọi API Refresh token hay không;
let failedQueue: any[] = []; //lưu danh sách request bị lỗi 401, <=> danh sách hàng đợi

//--------function xử lý hàng chờ----------------------
const processQueue = (error: any, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error)
      prom.reject(error); // request đang chờ sẽ bị reject.
    else prom.resolve(token); // tất cả request đang chờ sẽ được resolve với token mới.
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

    //kiểm tra token hết hạn (401 + message "Expired token!")
    if (
      error.response?.data?.code === 401 &&
      error.response?.data?.messages === "Expired token!" &&
      !originalRequest._retry //chặn việc refresh token lặp vô hạn. //undefine
    ) {
      if (isRefreshing) {
        // nếu refresh đang diễn ra, xếp request này vào hàng chờ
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

        //gửi request refresh token
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/refresh`,
          {
            token: refreshToken,
          },
        );

        const { accessToken: newToken, refreshToken: newRefreshToken } =
          res.data.result;

        //lưu lại token mới
        localStorage.setItem("accessToken", newToken);
        localStorage.setItem("refreshToken", newRefreshToken);

        //cập nhật header mặc định cho axios
        api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        processQueue(null, newToken);

        //gửi lại request cũ
        if (originalRequest.headers)
          originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest);

        //nếu có lỗi thì cho đăng nhập lại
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

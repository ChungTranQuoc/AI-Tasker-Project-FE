import type { AxiosError } from "axios";

//Type không giúp Axios bắt data, type giúp mình dùng data đúng
type ApiErrorResponse = {
  messages?: string;
  message?: string;
};

 export type ApiError = AxiosError<ApiErrorResponse>; //AxiosError có kiểu dữ liệu nhận vào là ApiErrorResponse



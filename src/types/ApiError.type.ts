import type { AxiosError } from "axios";

// Kiểu dữ liệu không giúp Axios bắt data, nhưng giúp mình dùng data đúng.
type ApiErrorResponse = {
  messages?: string;
  message?: string;
};
// ApiErrorResponse giúp TypeScript biết data lỗi có những field nào.
 export type ApiError = AxiosError<ApiErrorResponse>; // AxiosError nhận kiểu dữ liệu lỗi là ApiErrorResponse.



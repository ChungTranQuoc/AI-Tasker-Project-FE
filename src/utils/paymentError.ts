import type { ApiError } from "@/types/ApiError.type";

export function getPaymentErrorMessage(error: ApiError) {
  return (
    error.response?.data?.messages ??
    error.response?.data?.message ??
    "Create SePay payment failed"
  );
}

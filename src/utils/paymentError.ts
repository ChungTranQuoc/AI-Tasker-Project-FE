import type { ApiError } from "@/types/ApiError.type";

export function getPaymentErrorMessage(error: ApiError) {
  return (
    error.response?.data?.messages ??
    error.response?.data?.message ??
    "Tạo thanh toán SePay thất bại"
  );
}

export const isInsufficientBalanceError = (error: ApiError) => {
  const message = getPaymentErrorMessage(error).toLowerCase();

  return (
    message.includes("insufficient") ||
    message.includes("not enough") ||
    message.includes("balance")
  );
};

const TRANSACTION_TYPE_LABELS: Record<string, string> = {
  PROJECT_ESCROW: "Ký quỹ dự án",
  USER_DEPOSIT: "Nạp tiền vào ví",
  USER_WITHDRAW: "Rút tiền khỏi ví",
  PROJECT_ESCROW_DEPOSIT: "Nạp tiền ký quỹ dự án",
  PROJECT_ESCROW_RELEASE: "Giải ngân dự án",
  PROJECT_ESCROW_REFUND: "Hoàn tiền dự án",
  PROPOSAL_PURCHASE: "Thanh toán đề xuất",
  EXPERT_SERVICE_PURCHASE: "Thanh toán dịch vụ AI",
  PLATFORM_FEE: "Phí nền tảng",
};

export const transactionTypeOptions = Object.entries(
  TRANSACTION_TYPE_LABELS,
).map(([value, label]) => ({ value, label }));

export function formatTransactionTypeLabel(value?: string | null) {
  if (!value?.trim()) return "Giao dịch";

  return TRANSACTION_TYPE_LABELS[value.trim().toUpperCase()] ?? "Giao dịch khác";
}

export function formatPaymentMethodLabel(value?: string | null) {
  const normalized = value?.trim().toUpperCase();

  if (normalized === "WALLET") return "Ví AI Tasker";
  if (normalized === "SEPAY") return "SePay";

  return "Phương thức khác";
}

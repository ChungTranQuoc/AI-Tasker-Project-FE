// Các hàm định dạng dùng chung cho AI service card.

export function formatAIServiceStatus(status?: string) {
  if (!status) return "Not available";

  return status
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatServiceFee(value?: number, currency = "VND") {
  if (typeof value !== "number") return "Not set";

  return `${value.toLocaleString("vi-VN")} ${currency || "VND"}`;
}

export function getAIServiceText(value?: string) {
  return value?.trim() || "Not provided";
}

export function getAIServiceStatusBadgeClassName(status?: string) {
  switch (status) {
    case "OPEN":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING_REVIEW":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "REJECTED":
      return "border-red-200 bg-red-50 text-red-700";
    case "DRAFT":
      return "border-border bg-muted text-muted-foreground";
    case "DELETED":
      return "border-border bg-muted text-muted-foreground";
    default:
      return "";
  }
}

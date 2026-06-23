// Cac ham dinh dang chung cho AI Service, tranh lap code giua cac card.

export function formatAIServiceStatus(status?: string) {
  if (!status) return "Not available";

  return status
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatServiceFee(value?: number, currency = "VND") {
  if (typeof value !== "number") return "Chưa đặt";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getAIServiceText(value?: string) {
  return value?.trim() || "Not provided";
}

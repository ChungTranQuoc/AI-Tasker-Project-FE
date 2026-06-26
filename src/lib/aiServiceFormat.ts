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
  if (typeof value !== "number") return "ChÆ°a Ä‘áº·t";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getAIServiceText(value?: string) {
  return value?.trim() || "Not provided";
}

export function getAIServiceStatusBadgeClassName(status?: string) {
  switch (status) {
    case "OPEN":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "CLOSED":
      return "border-red-200 bg-red-50 text-red-700";
    case "DELETED":
      return "border-slate-300 bg-slate-100 text-slate-600";
    default:
      return "";
  }
}

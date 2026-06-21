// Cac ham dinh dang chung cho job post, de tranh lap code trong cac component.
// Card khong tu format truc tiep, no dung helper tu myJobPostFormat.ts.

export function formatStatus(status: string) {
  return status
    .toLowerCase()
    .split("_") // Tach chuoi thanh mang dua vao dau _.
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" "); // Noi mang lai thanh chuoi, cach nhau bang dau cach.
} // Ham nay dung de doi status tu dang BE tra ve thanh dang de doc tren UI.

export function formatBudget(value?: number) {
  if (typeof value !== "number") return "Chưa đặt";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value?: string) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getText(value?: string) {
  return value?.trim() || "Not provided";
} // Ham nay dung de xu ly text truoc khi hien thi.
// Neu text rong hoac chi co khoang trang,
// no se tra ve "Not provided".

// Các hàm định dạng chung cho job post, tránh lặp code trong nhiều component.
// Card không tự format trực tiếp mà dùng helper từ myJobPostFormat.ts.

export function formatStatus(status: string) {
  const statusLabels: Record<string, string> = {
    DRAFT: "Bản nháp",
    OPEN: "Đang mở",
    HIDDEN: "Đã ẩn",
    CLOSED: "Đã đóng",
    CANCELED: "Đã hủy",
  };

  if (statusLabels[status]) return statusLabels[status];

  return status
    .toLowerCase()
    .split("_") // Tách chuỗi thành mảng dựa vào dấu _.
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" "); // Nối mảng lại thành chuỗi, cách nhau bằng dấu cách.
} // Hàm này đổi status BE trả về thành dạng dễ đọc trên UI.

export function formatBudget(value?: number) {
  if (typeof value !== "number") return "Chưa đặt";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value?: string) {
  if (!value) return "Không có thông tin";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Không có thông tin";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getText(value?: string) {
  return value?.trim() || "Chưa cung cấp";
} // Hàm này xử lý text trước khi hiển thị.
// Nếu text rỗng hoặc chỉ có khoảng trắng,
// hàm sẽ trả về "Not provided".

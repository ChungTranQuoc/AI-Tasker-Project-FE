const statusLabels: Record<string, string> = {
  DRAFT: "Bản nháp",
  OPEN: "Đang mở",
  HIDDEN: "Đã ẩn",
  CLOSED: "Đã đóng",
  CANCELED: "Đã hủy",
  PENDING_REVIEW: "Đang chờ xét duyệt",
  REJECTED: "Đã từ chối",
  DELETED: "Đã xóa",
};

export const statusLabel = (value?: string | null) =>
  value ? statusLabels[value] ?? value.replaceAll("_", " ") : "N/A";

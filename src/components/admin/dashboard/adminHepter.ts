import type { AdminRole, AdminUserStatus } from "@/types/admin-dashboard";

export const formatNumber = (value?: number | null) =>
  new Intl.NumberFormat("vi-VN").format(value ?? 0);

export const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export const getInitials = (name?: string | null) => {
  if (!name) return "U";

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
};

export const getRoleBadgeClass = (role: AdminRole) => {
  if (role === "ADMIN") return "border-red-200 bg-red-50 text-red-700";
  if (role === "EXPERT") return "border-orange-200 bg-orange-50 text-orange-700";
  return "border-emerald-200 bg-emerald-50 text-emerald-700";
};

export const getStatusBadgeClass = (status: AdminUserStatus) => {
  if (status === "ACTIVE") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  if (status === "BANNED" || status === "LOCKED") {
    return "border-red-200 bg-red-50 text-red-700";
  }

  return "border-border bg-muted text-muted-foreground";
};

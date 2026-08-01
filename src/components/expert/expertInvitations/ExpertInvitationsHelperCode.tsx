import type {
  InvitationResponse,
  InvitationStatus,
} from "@/types/invitation.type";
import {
  formatTimelineLabel,
  normalizeTimelineLabel,
} from "@/utils/timeline";

export const statusStyles: Record<InvitationStatus, string> = {
  PENDING: "border-amber-200 bg-amber-100 text-amber-700",
  ACCEPTED: "border-emerald-200 bg-emerald-100 text-emerald-700",
  REJECTED: "border-rose-200 bg-rose-100 text-rose-700",
  EXPIRED: "border-border bg-muted text-muted-foreground",
  PAYMENT_EXPIRED: "border-red-200 bg-red-100 text-red-700",
};

const timelineUnitLabels = {
  DAY: ["ngày", "ngày"],
  WEEK: ["tuần", "tuần"],
  MONTH: ["tháng", "tháng"],
} as const;

const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export const formatDate = (value?: string | null): string => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return dateFormatter.format(date);
};

export const formatMoney = (value?: number | null): string => {
  return `${new Intl.NumberFormat("vi-VN").format(value ?? 0)} VND`;
};

export const isTimelineUnit = (
  unit: string | null | undefined,
): unit is keyof typeof timelineUnitLabels => {
  return Boolean(unit && unit in timelineUnitLabels);
};

export const formatTimeLine = (invitation: InvitationResponse): string => {
  if (invitation.finalTimeline?.trim()) {
    return normalizeTimelineLabel(invitation.finalTimeline);
  }

  const value = invitation.finalTimelineValue;
  const unit = invitation.finalTimelineUnit;

  if (!value || !isTimelineUnit(unit)) return "Chưa thiết lập";

  return formatTimelineLabel(value, unit);
};

export const getClientLabel = (invitation: InvitationResponse): string => {
  const companyName = invitation.companyName?.trim();
  const contactName = invitation.contactName?.trim();

  if (companyName && contactName) return `${companyName} - ${contactName}`;
  return companyName || contactName || "Khách hàng không xác định";
};

export const splitInvitationDetailText = (
  value: string | null | undefined,
): string[] => {
  if (!value?.trim()) return [];

  return value
    .split(/\r?\n|[;,]/)
    .map((item) => item.trim())
    .filter(Boolean);
};

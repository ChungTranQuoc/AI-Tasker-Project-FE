import type { TimelineUnit, TimelineValue } from "@/types/timeline.type";

const TIMELINE_LABELS: Record<
  TimelineUnit,
  { singular: string; plural: string }
> = {
  DAY: { singular: "day", plural: "days" },
  WEEK: { singular: "week", plural: "weeks" },
  MONTH: { singular: "month", plural: "months" },
};

/**
 * Ghép số lượng và đơn vị thành chuỗi backend application đang sử dụng.
 */
export function formatTimeline(value: number, unit: TimelineUnit): string {
  const label =
    value === 1
      ? TIMELINE_LABELS[unit].singular
      : TIMELINE_LABELS[unit].plural;

  return `${value} ${label}`;
}

/**
 * Đọc timeline cũ dạng text để tự điền vào form invitation.
 * Với khoảng thời gian như "10-14 days", lấy mốc lớn hơn để tránh cam kết
 * ngắn hơn thời gian expert đã dự kiến.
 */
export function parseTimeline(
  timeline: string | null | undefined,
): TimelineValue {
  const normalized =
    timeline
      ?.trim()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/đ/g, "d")
      .toLowerCase() ?? "";
  const numericValues = normalized.match(/\d+/g)?.map(Number) ?? [];
  const value = Math.max(...numericValues, 1);

  if (
    normalized.includes("month") ||
    normalized.includes("thang")
  ) {
    return { value, unit: "MONTH" };
  }

  if (
    normalized.includes("week") ||
    normalized.includes("tuan")
  ) {
    return { value, unit: "WEEK" };
  }

  return { value, unit: "DAY" };
}

/**
 * Chuẩn hóa timeline response để card luôn hiển thị cùng một định dạng.
 */
export function normalizeTimelineLabel(
  timeline: string | null | undefined,
): string {
  if (!timeline?.trim()) return "Not set";

  const parsed = parseTimeline(timeline);
  return formatTimeline(parsed.value, parsed.unit);
}

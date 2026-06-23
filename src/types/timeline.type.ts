/**
 * Đơn vị timeline đồng bộ với backend.
 */
export type TimelineUnit = "DAY" | "WEEK" | "MONTH";

export type TimelineValue = {
  value: number;
  unit: TimelineUnit;
};

export function formatVnd(value: number | null | undefined): string {
  return `${new Intl.NumberFormat("vi-VN").format(value ?? 0)} VND`;
}

export function formatVndInput(value: number | null | undefined): string {
  if (value === null || value === undefined) return "";

  return new Intl.NumberFormat("vi-VN").format(value);
}

export function parseVndInput(
  value: string,
  emptyValue: number | undefined = undefined,
): number | undefined {
  const digits = value.replace(/\D/g, "");

  return digits ? Number(digits) : emptyValue;
}

export const statusLabel = (value?: string | null) =>
  value ? value.replaceAll("_", " ") : "N/A";

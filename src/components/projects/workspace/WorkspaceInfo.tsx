export const InfoRow = ({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) => (
  <div className="flex items-start justify-between gap-4 text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span
      className="max-w-[180px] truncate text-right font-medium"
      title={value ?? "Không có"}
    >
      {value || "Không có"}
    </span>
  </div>
);

export const InfoBlock = ({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) => (
  <div className="rounded-lg border bg-muted/30 p-4">
    <p className="text-xs font-semibold uppercase text-muted-foreground">
      {label}
    </p>
    <p className="mt-1 font-semibold">{value || "Không có"}</p>
  </div>
);

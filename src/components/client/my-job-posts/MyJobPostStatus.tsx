import { Badge } from "@/components/ui/badge";
import { formatStatus } from "@/lib/myJobPostFormat";

const statusStyles: Record<string, string> = {
  DRAFT: "border-slate-200 bg-slate-100 text-slate-700",
  OPEN: "border-emerald-200 bg-emerald-50 text-emerald-700",
  HIDDEN: "border-slate-200 bg-slate-50 text-slate-600",
  CLOSED: "border-zinc-200 bg-zinc-100 text-zinc-700",
  IN_PROGRESS: "border-blue-200 bg-blue-50 text-blue-700",
  COMPLETED: "border-zinc-200 bg-zinc-100 text-zinc-700",
  CANCELED: "border-red-200 bg-red-50 text-red-700",
  CANCELLED: "border-red-200 bg-red-50 text-red-700",
};

type MyJobPostStatusProps = {
  status?: string;
};

function MyJobPostStatus({ status }: MyJobPostStatusProps) {
  if (!status) return null;

  const normalizedStatus = status.toUpperCase();

  // Nếu status không khớp với key nào trong statusStyles, dùng style mặc định.
  // Component hiển thị badge status. Nếu BE chưa trả status thì không hiển thị gì.
  return (
    <Badge
      variant="outline"
      className={
        statusStyles[normalizedStatus] ??
        "border-border bg-muted text-muted-foreground"
      }
    >
      {formatStatus(normalizedStatus)}
    </Badge>
  );
}

export default MyJobPostStatus;

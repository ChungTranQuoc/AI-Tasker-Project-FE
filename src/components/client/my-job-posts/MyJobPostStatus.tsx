import { Badge } from "@/components/ui/badge";
import { formatStatus } from "@/lib/myJobPostFormat";

const statusStyles: Record<string, string> = {
  DRAFT: "border-border bg-muted text-muted-foreground",
  OPEN: "border-emerald-200 bg-emerald-50 text-emerald-700",
  HIDDEN: "border-border bg-muted text-muted-foreground",
  CLOSED: "border-border bg-muted text-muted-foreground",
  IN_PROGRESS: "border-orange-200 bg-orange-50 text-orange-700",
  COMPLETED: "border-border bg-muted text-muted-foreground",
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

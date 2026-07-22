import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "./adminHepter";

const statusLabels: Record<string, string> = {
  ACTIVE: "Đang hoạt động",
  CANCELED: "Đã hủy",
  COMPLETED: "Đã hoàn thành",
  DISPUTED: "Đang tranh chấp",
  PENDING: "Đang chờ",
  WAITING_ESCROW: "Chờ ký quỹ",
  WAITING_EXPERT_ACCEPT: "Chờ chuyên gia chấp nhận",
};

function ProjectStatusPanel({
  statuses,
  loading,
}: {
  statuses: Record<string, number>;
  loading?: boolean;
}) {
  if (loading) {
    return <Skeleton className="h-[190px] w-full" />;
  }

  const total =
    Object.values(statuses).reduce((sum, value) => sum + value, 0) || 1;

  return (
    <div className="space-y-3">
      {Object.entries(statuses).map(([status, value]) => (
        <div key={status} className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="capitalize text-muted-foreground">
              {statusLabels[status] ?? status.replaceAll("_", " ")}
            </span>
            <span className="font-medium">{formatNumber(value)}</span>
          </div>

          <Progress value={(value / total) * 100} />
        </div>
      ))}
    </div>
  );
}

export default ProjectStatusPanel;

import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { formatStatusLabel } from "@/lib/statusLabel";
import { formatNumber } from "./adminHepter";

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

  if (Object.keys(statuses).length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Chưa có dữ liệu trạng thái dự án.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {Object.entries(statuses).map(([status, value]) => (
        <div key={status} className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="capitalize text-muted-foreground">
              {formatStatusLabel(status)}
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

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "./adminHepter";

type StatCardProps = {
  title: string;
  value: number | string;
  caption: string;
  icon: React.ElementType;
  tone: "orange" | "emerald" | "amber" | "rose";
  loading?: boolean;
};

function DashboardStatCard({
  title,
  value,
  caption,
  icon: Icon,
  tone,
  loading,
}: StatCardProps) {
  const toneClassMap = {
    orange: "bg-orange-50 text-orange-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>

            {loading ? (
              <Skeleton className="mt-3 h-8 w-24" />
            ) : (
              <div className="mt-2 text-3xl font-bold tracking-tight">
                {typeof value === "number" ? formatNumber(value) : value}
              </div>
            )}

            <p className="mt-2 text-xs text-muted-foreground">{caption}</p>
          </div>

          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${toneClassMap[tone]}`}
          >
            <Icon className="size-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default DashboardStatCard;

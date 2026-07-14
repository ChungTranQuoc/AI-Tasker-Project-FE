import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "./adminHepter";

type StatCardProps = {
  title: string;
  value: number | string;
  caption: string;
  icon: React.ElementType;
  tone: "blue" | "emerald" | "violet" | "orange";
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
    blue: "bg-blue-50 text-blue-700",
    emerald: "bg-emerald-50 text-emerald-700",
    violet: "bg-violet-50 text-violet-700",
    orange: "bg-orange-50 text-orange-700",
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

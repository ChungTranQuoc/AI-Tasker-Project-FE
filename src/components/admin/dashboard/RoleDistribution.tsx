import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "./adminHepter";
import { Progress } from "@/components/ui/progress";


function RoleDistribution({
  clients,
  experts,
  admins,
  loading,
}: {
  clients: number;
  experts: number;
  admins: number;
  loading?: boolean;
}) {
  if (loading) {
    return <Skeleton className="h-[210px] w-full" />;
  }

  const total = clients + experts + admins || 1;

  const rows = [
    { label: "Clients", value: clients, className: "bg-blue-600" },
    { label: "Experts", value: experts, className: "bg-emerald-600" },
    { label: "Admins", value: admins, className: "bg-red-600" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <div className="flex size-28 items-center justify-center rounded-full border-[14px] border-blue-600 bg-background shadow-inner">
          <div className="text-center">
            <div className="text-xl font-bold">{formatNumber(total)}</div>
            <div className="text-xs text-muted-foreground">users</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <span className={`size-2 rounded-full ${row.className}`} />
                {row.label}
              </span>
              <span className="font-medium">{formatNumber(row.value)}</span>
            </div>

            <Progress value={(row.value / total) * 100} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default RoleDistribution;

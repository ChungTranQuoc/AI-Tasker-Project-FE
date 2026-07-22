import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "./adminHepter";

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
  const clientPercent = (clients / total) * 100;
  const expertPercent = (experts / total) * 100;
  const adminPercent = (admins / total) * 100;
  const donutBackground =
    clients + experts + admins === 0
      ? "conic-gradient(#e2e8f0 0deg 360deg)"
      : `conic-gradient(
          #FF8A00 0deg ${clientPercent * 3.6}deg,
          #059669 ${clientPercent * 3.6}deg ${(clientPercent + expertPercent) * 3.6}deg,
          #dc2626 ${(clientPercent + expertPercent) * 3.6}deg ${(clientPercent + expertPercent + adminPercent) * 3.6}deg
        )`;

  const rows = [
    { label: "Khách hàng", value: clients, className: "bg-orange-500", barClassName: "bg-orange-500" },
    { label: "Chuyên gia", value: experts, className: "bg-emerald-600", barClassName: "bg-emerald-600" },
    { label: "Quản trị viên", value: admins, className: "bg-red-600", barClassName: "bg-red-600" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <div
          className="flex size-28 items-center justify-center rounded-full p-[14px]"
          style={{ background: donutBackground }}
        >
          <div className="flex size-full items-center justify-center rounded-full bg-background text-center shadow-inner">
            <div>
            <div className="text-xl font-bold">{formatNumber(total)}</div>
            <div className="text-xs text-muted-foreground">người dùng</div>
            </div>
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

            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${row.barClassName}`}
                style={{ width: `${(row.value / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RoleDistribution;

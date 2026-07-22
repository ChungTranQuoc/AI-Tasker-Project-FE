import { Skeleton } from "@/components/ui/skeleton";
import type { AdminUserGrowth } from "@/types/admin-dashboard";

function UserGrowthChart({
  data,
  loading,
}: {
  data?: AdminUserGrowth;
  loading?: boolean;
}) {
  if (loading) {
    return <Skeleton className="h-[280px] w-full" />;
  }

  const labels = data?.labels ?? [];
  const clients = data?.clients ?? [];
  const experts = data?.experts ?? [];
  const maxValue = Math.max(...clients, ...experts, 1);

  const width = 720;
  const height = 260;
  const padding = 34;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const toPoints = (values: number[]) =>
    values
      .map((value, index) => {
        const x =
          padding +
          (labels.length <= 1 ? 0 : (index / (labels.length - 1)) * chartWidth);
        const y = padding + chartHeight - (value / maxValue) * chartHeight;

        return `${x},${y}`;
      })
      .join(" ");

  return (
    <div className="w-full overflow-hidden">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[280px] w-full max-w-full"
        role="img"
        aria-label="Biểu đồ tăng trưởng người dùng"
      >
        {[0, 1, 2, 3].map((line) => {
          const y = padding + (line / 3) * chartHeight;

          return (
            <g key={line}>
              <line
                x1={padding}
                x2={width - padding}
                y1={y}
                y2={y}
                className="stroke-border"
              />
              <text
                x={padding - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-muted-foreground text-[11px]"
              >
                {Math.round(maxValue - (line / 3) * maxValue)}
              </text>
            </g>
          );
        })}

        {labels.map((label, index) => {
          const x =
            padding +
            (labels.length <= 1
              ? 0
              : (index / (labels.length - 1)) * chartWidth);

          return (
            <text
              key={label}
              x={x}
              y={height - 8}
              textAnchor="middle"
              className="fill-muted-foreground text-[11px]"
            >
              {label}
            </text>
          );
        })}

        <polyline
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={toPoints(clients)}
          className="stroke-orange-500"
        />

        <polyline
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={toPoints(experts)}
          className="stroke-emerald-600"
        />
      </svg>

      <div className="mt-2 flex items-center justify-center gap-5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-orange-500" />
          Khách hàng
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-600" />
          Chuyên gia
        </span>
      </div>
    </div>
  );
}
export default UserGrowthChart;

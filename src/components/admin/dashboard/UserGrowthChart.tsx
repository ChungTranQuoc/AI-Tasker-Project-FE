import { Skeleton } from "@/components/ui/skeleton";
import type { AdminUserGrowth } from "@/types/admin-dashboard";
import { formatNumber } from "./adminHepter";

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
  const clientEndValue = clients.at(-1) ?? 0;
  const expertEndValue = experts.at(-1) ?? 0;
  const totalEndValue = clientEndValue + expertEndValue;
  const combinedValues = labels.map(
    (_, index) => (clients[index] ?? 0) + (experts[index] ?? 0),
  );
  const strongestGrowth = combinedValues.reduce(
    (result, value, index) => {
      if (index === 0) return result;

      const increase = value - (combinedValues[index - 1] ?? 0);
      return increase > result.increase ? { increase, index } : result;
    },
    { increase: 0, index: 0 },
  );
  const strongestGrowthLabel =
    strongestGrowth.increase > 0 && labels[strongestGrowth.index]
      ? `${labels[strongestGrowth.index]} (+${formatNumber(strongestGrowth.increase)})`
      : "Chưa ghi nhận";

  const width = 720;
  const height = 360;
  const paddingTop = 28;
  const paddingRight = 24;
  const paddingBottom = 44;
  const paddingLeft = 40;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  const groupWidth = chartWidth / Math.max(labels.length, 1);
  const barGap = 4;
  const barWidth = Math.min(18, Math.max(6, (groupWidth - 10) / 2));
  const getBarHeight = (value: number) => (value / maxValue) * chartHeight;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[300px] w-full max-w-full sm:h-[360px]"
        role="img"
        aria-label="Biểu đồ cột tăng trưởng khách hàng và chuyên gia"
      >
        {[0, 1, 2, 3].map((line) => {
          const y = paddingTop + (line / 3) * chartHeight;

          return (
            <g key={line}>
              <line
                x1={paddingLeft}
                x2={width - paddingRight}
                y1={y}
                y2={y}
                className="stroke-border"
              />
              <text
                x={paddingLeft - 10}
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
          const groupCenter =
            paddingLeft + groupWidth * index + groupWidth / 2;
          const clientValue = clients[index] ?? 0;
          const expertValue = experts[index] ?? 0;
          const clientBarHeight = getBarHeight(clientValue);
          const expertBarHeight = getBarHeight(expertValue);

          return (
            <g key={`${label}-${index}`}>
              <rect
                x={groupCenter - barGap / 2 - barWidth}
                y={paddingTop + chartHeight - clientBarHeight}
                width={barWidth}
                height={clientBarHeight}
                rx="3"
                className="fill-orange-500"
              >
                <title>{`${label}: ${formatNumber(clientValue)} khách hàng`}</title>
              </rect>
              <rect
                x={groupCenter + barGap / 2}
                y={paddingTop + chartHeight - expertBarHeight}
                width={barWidth}
                height={expertBarHeight}
                rx="3"
                className="fill-emerald-600"
              >
                <title>{`${label}: ${formatNumber(expertValue)} chuyên gia`}</title>
              </rect>
              <text
                x={groupCenter}
                y={height - 14}
                textAnchor="middle"
                className="fill-muted-foreground text-[11px]"
              >
                {label}
              </text>
            </g>
          );
        })}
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

      <div className="mt-5 grid grid-cols-2 border-y border-border sm:grid-cols-4">
        <GrowthSummaryItem
          label="Khách hàng cuối kỳ"
          value={formatNumber(clientEndValue)}
          valueClassName="text-orange-600"
        />
        <GrowthSummaryItem
          label="Chuyên gia cuối kỳ"
          value={formatNumber(expertEndValue)}
          valueClassName="text-emerald-700"
        />
        <GrowthSummaryItem
          label="Tổng cuối kỳ"
          value={formatNumber(totalEndValue)}
        />
        <GrowthSummaryItem
          label="Tăng mạnh nhất"
          value={strongestGrowthLabel}
        />
      </div>
    </div>
  );
}

function GrowthSummaryItem({
  label,
  value,
  valueClassName = "text-foreground",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="min-w-0 border-b border-r border-border px-3 py-4 last:border-r-0 sm:border-b-0">
      <p className="truncate text-[11px] font-semibold text-muted-foreground">
        {label}
      </p>
      <p className={`mt-1 truncate text-base font-extrabold ${valueClassName}`}>
        {value}
      </p>
    </div>
  );
}

export default UserGrowthChart;

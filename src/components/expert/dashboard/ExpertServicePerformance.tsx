import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { AIService } from "@/types/aiService.type";

type ExpertServicePerformanceProps = {
  services: AIService[];
  isLoading?: boolean;
};

function ExpertServicePerformance({
  services,
  isLoading = false,
}: ExpertServicePerformanceProps) {
  const openServices = services.filter(
    (service) => service.serviceStatus === "OPEN",
  ).length;
  const pendingServices = services.filter(
    (service) => service.serviceStatus === "PENDING_REVIEW",
  ).length;
  const openServiceFees = services
    .filter((service) => service.serviceStatus === "OPEN")
    .reduce((sum, service) => sum + (service.serviceFee ?? 0), 0);
  const performanceBars = [
    {
      label: "Bản nháp",
      value: services.filter((service) => service.serviceStatus === "DRAFT")
        .length,
    },
    { label: "Xem xét", value: pendingServices },
    { label: "Đang mở", value: openServices },
    {
      label: "Đã từ chối",
      value: services.filter(
        (service) => service.serviceStatus === "REJECTED",
      ).length,
    },
  ].filter((item) => item.value > 0);
  const hasServiceData = performanceBars.length > 0;
  const maxCount = Math.max(...performanceBars.map((item) => item.value), 1);
  const performanceMetrics = [
    { label: "Dịch vụ", value: String(services.length) },
    {
      label: "Giá trị đang niêm yết",
      value: `${openServiceFees.toLocaleString("vi-VN")} VND`,
    },
  ];

  return (
    <Card className="h-full">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium uppercase text-muted-foreground">
            Trạng thái dịch vụ
          </p>

          <p className="text-sm font-semibold text-foreground">
            Cập nhật trực tiếp
          </p>
        </div>

        {isLoading ? (
          <div className="mt-6 flex h-28 items-center justify-center text-muted-foreground">
            <Spinner />
          </div>
        ) : !hasServiceData ? (
          <div className="mt-6 flex h-28 items-center justify-center text-sm text-muted-foreground">
            Chưa có dịch vụ để thống kê.
          </div>
        ) : (
          <div className="mt-6 flex h-28 items-end gap-3">
            {performanceBars.map((bar) => (
              <div
                key={bar.label}
                className="flex h-full w-full flex-col justify-end gap-2"
              >
                <div
                  aria-label={bar.label}
                  className="w-full rounded-t-sm bg-primary/25"
                  style={{
                    height: `${Math.max((bar.value / maxCount) * 100, bar.value ? 16 : 4)}%`,
                  }}
                />
                <span className="text-center text-[11px] text-muted-foreground">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 border-t pt-4">
          <div className="grid grid-cols-2 gap-5">
            {performanceMetrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-xs uppercase text-muted-foreground">
                  {metric.label}
                </p>
                <h3 className="mt-1 text-xl font-bold text-foreground">
                  {metric.value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ExpertServicePerformance;

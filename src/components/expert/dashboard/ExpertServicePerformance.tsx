import { Card, CardContent } from "@/components/ui/card";

const performanceBars = [
  { label: "Mon", className: "h-[45%]" },
  { label: "Tue", className: "h-[70%]" },
  { label: "Wed", className: "h-[62%]" },
  { label: "Thu", className: "h-[95%]" },
  { label: "Fri", className: "h-[75%]" },
  { label: "Sat", className: "h-[45%]" },
  { label: "Sun", className: "h-[70%]" },
];

const performanceMetrics = [
  { label: "Service Views", value: "4,821" },
  { label: "Total Orders", value: "28" },
];

function ExpertServicePerformance() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium uppercase text-muted-foreground">
            Service Performance
          </p>

          <p className="text-sm font-semibold text-foreground">Last 7 days</p>
        </div>

        <div className="mt-8 flex h-36 items-end gap-3">
          {performanceBars.map((bar) => (
            <div
              key={bar.label}
              aria-label={bar.label}
              className={`w-full rounded-t-sm bg-primary/20 ${bar.className}`}
            />
          ))}
        </div>

        <div className="mt-6 border-t pt-5">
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

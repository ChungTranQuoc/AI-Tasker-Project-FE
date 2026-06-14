// MediaPanel dung de hien thi anh chinh trong phan noi dung public, co lop chu phu phia duoi anh.
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MediaPanelProps = {
  label?: string;
  title?: string;
  image?: string;
  compact?: boolean;
};

function MediaPanel({ label, title, image, compact = false }: MediaPanelProps) {
  return (
    <Card className="h-full overflow-hidden border border-foreground/60 shadow-lg">
      <CardContent className="h-full p-0">
        <div
          className={cn(
            "relative overflow-hidden bg-muted",
            compact
              ? "h-[280px] sm:h-[320px] lg:h-full lg:min-h-0"
              : "h-[300px] sm:h-[340px] lg:h-full lg:min-h-[360px]",
          )}
        >
          {image ? (
            <img
              src={image}
              alt={title ?? label ?? "Public page image"}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-foreground">
              WORKFLOW VISUALIZATION
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {(label || title) ? (
            <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-background/90 p-4 shadow-md backdrop-blur">
              {label ? (
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {label}
                </p>
              ) : null}
              {title ? (
                <h3 className="mt-1 text-xl font-bold leading-tight text-foreground sm:text-2xl">
                  {title}
                </h3>
              ) : null}
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

export default MediaPanel;

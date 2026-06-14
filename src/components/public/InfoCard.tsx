// InfoCard là thẻ nội dung dùng chung cho public page, có icon, tiêu đề, mô tả và danh sách chi tiết nếu cần.
import type { LucideIcon } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type InfoCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  details?: string[];
  featured?: boolean;
};

function InfoCard({ title, description, icon: Icon, details, featured = false }: InfoCardProps) {
  return (
    <Card
      className={cn(
        "h-full border border-border bg-card",
        featured && "border-foreground/40",
      )}
    >
      <CardContent className="flex h-full flex-col gap-5 p-8">
        <div className="flex size-11 items-center justify-center rounded-lg border bg-muted text-foreground">
          <Icon className="size-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        {details?.length ? (
          <div className="mt-auto grid gap-3 pt-2">
            {details.map((detail) => (
              <div key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="size-4 text-foreground" />
                <span>{detail}</span>
              </div>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default InfoCard;

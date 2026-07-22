import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatServiceFee } from "@/lib/aiServiceFormat";
import type { AIService } from "@/types/aiService.type";

type AIServiceDetailMetaProps = {
  serviceName: AIService["serviceName"];
  serviceDescription: AIService["serviceDescription"];
  serviceFee: AIService["serviceFee"];
  currency?: string;
  category?: AIService["category"];
  skills?: AIService["skills"];
};

function AIServiceDetailMeta({
  serviceName,
  serviceDescription,
  serviceFee,
  currency,
  category,
  skills,
}: AIServiceDetailMetaProps) {
  return (
    <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-6 p-5">
        <div className="space-y-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
            {serviceName}
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            {serviceDescription}
          </p>
          <div className="text-lg font-bold text-foreground">
            {formatServiceFee(serviceFee, currency)}
          </div>
        </div>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-background p-4">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Danh mục
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-foreground">
              {category?.categoryName ?? "Không có"}
            </p>
          </div>
          <div className="rounded-md border border-border bg-background p-4">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Phí
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-foreground">
              {formatServiceFee(serviceFee, currency)}
            </p>
          </div>

          {skills && skills.length > 0 ? (
            <div className="rounded-md border border-border bg-background p-4 sm:col-span-2">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Kỹ năng cần thiết
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill.skillId} variant="secondary">
                    {skill.skillName}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

export default AIServiceDetailMeta;

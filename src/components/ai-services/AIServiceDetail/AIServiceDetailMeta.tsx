import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-bold text-foreground">{serviceName}</h1>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{serviceDescription}</p>
        <div className="text-lg font-bold text-foreground">
          {formatServiceFee(serviceFee, currency)}
        </div>
      </div>

      <Separator />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border bg-card p-3">
          <p className="text-xs font-medium text-muted-foreground">Category</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{category?.categoryName ?? "—"}</p>
        </div>
        <div className="rounded-lg border bg-card p-3">
          <p className="text-xs font-medium text-muted-foreground">Fee</p>
          <p className="mt-1 text-sm font-semibold text-foreground font-mono">
            {formatServiceFee(serviceFee, currency)}
          </p>
        </div>
        {skills && skills.length > 0 ? (
          <Card className="sm:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Required skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill.skillId} variant="secondary">
                  {skill.skillName}
                </Badge>
              ))}
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}

export default AIServiceDetailMeta;

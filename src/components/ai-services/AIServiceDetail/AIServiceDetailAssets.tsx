import { FileArchive, FileText, Lock, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { AIService } from "@/types/aiService.type";

type AIServiceDetailAssetsProps = {
  serviceFileResponse?: AIService["serviceFileResponse"];
  isExpert?: boolean;
};

function LockedAssetField({
  description,
  icon: Icon,
  label,
}: {
  description: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        disabled
        className="mt-4 w-full cursor-not-allowed justify-center gap-2 opacity-70"
      >
        <Lock className="size-4" />
        Bị khóa
      </Button>
    </div>
  );
}

function AIServiceDetailAssets({ serviceFileResponse }: AIServiceDetailAssetsProps) {
  const hasAttachedFile = Boolean(serviceFileResponse?.productFile);
  const lockedDescription = hasAttachedFile
    ? "Có sẵn sau khi mua."
    : "Chưa đính kèm tệp.";

  return (
    <Card className="border-dashed bg-muted/40">
      <CardContent className="space-y-4 p-5">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Tệp bàn giao đang bị khóa
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Bạn có thể thấy các tệp hiện có, nhưng chỉ có thể tải xuống sau khi hoàn tất quy trình mua.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <LockedAssetField
            icon={FileText}
            label="Tệp tài liệu"
            description={
              serviceFileResponse?.productType === "DOCUMENT"
                ? lockedDescription
                : "Không có tài liệu đính kèm."
            }
          />
          <LockedAssetField
            icon={FileArchive}
            label="Tệp nguồn"
            description={lockedDescription}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function AIServiceDetailAssetsSection({
  serviceFileResponse,
}: AIServiceDetailAssetsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Tài nguyên bàn giao
      </h2>
      <AIServiceDetailAssets serviceFileResponse={serviceFileResponse} />
    </div>
  );
}

export { AIServiceDetailAssets, AIServiceDetailAssetsSection };
export default AIServiceDetailAssetsSection;

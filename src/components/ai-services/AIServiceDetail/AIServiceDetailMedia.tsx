import { ShieldCheck } from "lucide-react";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatAIServiceStatus } from "@/lib/aiServiceFormat";
import type { AIService } from "@/types/aiService.type";

type AIServiceDetailMediaProps = {
  serviceName: AIService["serviceName"];
  serviceImage?: string | null;
  videoDemo?: string | null;
  serviceStatus?: AIService["serviceStatus"];
};

function AIServiceDetailMedia({
  serviceName,
  serviceImage,
  videoDemo,
  serviceStatus,
}: AIServiceDetailMediaProps) {
  const canPreviewMedia = serviceStatus === "OPEN";

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-video w-full bg-muted">
          {serviceImage && canPreviewMedia ? (
            <img
              src={serviceImage}
              alt={serviceName}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
              No preview image
            </div>
          )}
        </div>
        <div className="border-t bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {serviceStatus ? (
              <Badge variant="outline" className="border-emerald-600 text-emerald-700">
                <ShieldCheck className="mr-1.5 size-3.5" />
                {formatAIServiceStatus(serviceStatus)}
              </Badge>
            ) : (
              <span />
            )}
            {typeof videoDemo === "string" ? (
              <AIServiceVideoDemoButton videoDemo={videoDemo} />
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default AIServiceDetailMedia;

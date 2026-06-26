import { ExternalLink } from "lucide-react";
import { useLocation } from "react-router-dom";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/models/routePath";
import { useNavigate } from "react-router-dom";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceStatusBadgeClassName,
  getAIServiceText,
} from "@/lib/aiServiceFormat";
import type { AIService } from "@/types/aiService.type";

function AIServiceCard({ service }: { service: AIService }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const viewerRole = pathname.startsWith(ROUTES.EXPERT_PAGE) ? "EXPERT" : "CLIENT";

  const handlePrimary = () => {
    const basePath =
      viewerRole === "EXPERT" ? ROUTES.EXPERT_PAGE : ROUTES.CLIENT_PAGE;

    navigate(`${basePath}/${ROUTES.AISERVICES}/${service.serviceId}`);
  };

  return (
    <Card className="overflow-hidden shadow-none">
      <div className="grid min-h-56 md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="flex min-h-48 items-center justify-center bg-muted">
          {service.serviceImage ? (
            <img
              src={service.serviceImage}
              alt={service.serviceName}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-xs text-muted-foreground">
              No image
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold">{service.serviceName}</h2>
              {service.serviceStatus && (
                <Badge
                  variant="outline"
                  className={getAIServiceStatusBadgeClassName(
                    service.serviceStatus,
                  )}
                >
                  {formatAIServiceStatus(service.serviceStatus)}
                </Badge>
              )}
            </div>
            <p className="text-xl font-bold">
              {formatServiceFee(service.serviceFee, service.currency)}
            </p>
          </div>

          <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {getAIServiceText(service.serviceDescription)}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {service.category && (
              <Badge variant="outline">{service.category.categoryName}</Badge>
            )}
            {service.skills.map((skill) => (
              <Badge key={skill.skillId} variant="secondary">
                {skill.skillName}
              </Badge>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap justify-end gap-2 pt-5">
            <AIServiceVideoDemoButton videoDemo={service.videoDemo} />
            <Button type="button" variant="outline" onClick={handlePrimary}>
              {viewerRole === "CLIENT" ? "Buy Service" : "View Details"}
              <ExternalLink className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default AIServiceCard;


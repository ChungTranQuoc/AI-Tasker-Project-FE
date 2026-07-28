import { Bot, ExternalLink, MessageSquareText, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import AIServiceExpertIdentity from "@/components/ai-services/AIServiceExpertIdentity";
import ExpertReviewsPanel from "@/components/ratings/ExpertReviewsPanel";
import ExpertRatingStars from "@/components/ratings/ExpertRatingStars";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceStatusBadgeClassName,
  getAIServiceText,
} from "@/lib/aiServiceFormat";
import { ROUTES } from "@/models/routePath";
import type { AIService } from "@/types/aiService.type";

function AIServiceCard({ service }: { service: AIService }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const viewerRole = pathname.startsWith(ROUTES.EXPERT_PAGE)
    ? "EXPERT"
    : "CLIENT";
  const visibleSkills = service.skills.slice(0, 2);
  const hiddenSkillCount = Math.max(service.skills.length - visibleSkills.length, 0);
  const rating = service.rating ?? 0;
  const ratingCount = service.ratingCount ?? 0;
  const hasRating = ratingCount > 0;
  const canViewReviews = Number(service.expertProfileId) > 0;

  const handlePrimary = () => {
    const basePath =
      viewerRole === "EXPERT" ? ROUTES.EXPERT_PAGE : ROUTES.CLIENT_PAGE;

    navigate(`${basePath}/${ROUTES.AISERVICES}/${service.serviceId}`);
  };

  return (
    <Card className="group flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgb(7_26_61/0.1)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted/45">
        <div className="absolute right-2.5 top-2.5 z-10">
          {service.serviceStatus ? (
            <Badge
              variant="outline"
              className={getAIServiceStatusBadgeClassName(
                service.serviceStatus,
              ) + " px-2 py-0.5 text-[11px]"}
            >
              {formatAIServiceStatus(service.serviceStatus)}
            </Badge>
          ) : null}
        </div>

        <div className="size-full p-2.5">
          {service.serviceImage ? (
            <img
              src={service.serviceImage}
              alt={service.serviceName}
              className="size-full rounded-md bg-background object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-background text-xs font-semibold text-muted-foreground">
              <Bot className="size-10 text-primary" />
              Không có ảnh
            </div>
          )}
        </div>

        {service.category ? (
          <Badge className="absolute bottom-2.5 left-2.5 z-10 max-w-[calc(100%-1.25rem)] truncate border border-white/20 bg-[#070A12]/90 px-2 py-0.5 text-[11px] text-white shadow-sm backdrop-blur">
            {service.category.categoryName}
          </Badge>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-2.5">
        <AIServiceExpertIdentity
          expertProfileId={service.expertProfileId}
          expertName={service.expertName}
          expertAvatarUrl={service.expertAvatarUrl}
        />

        <div className="min-w-0">
          <h2
            className="h-5 truncate whitespace-nowrap text-sm font-black leading-5 text-foreground"
            title={service.serviceName}
          >
            {service.serviceName}
          </h2>
          <p className="mt-1 text-lg font-black leading-6 text-primary">
            {formatServiceFee(service.serviceFee, service.currency)}
          </p>
          <div className="mt-1 flex min-h-8 w-full items-center gap-2 px-0.5">
            <ExpertRatingStars
              rating={hasRating ? rating : 0}
              spread={!hasRating}
              className={
                hasRating
                  ? "min-w-0 flex-1 [&_svg]:size-3.5"
                  : "min-w-0 flex-1 [&_svg]:size-6"
              }
            />
            {hasRating ? (
              <span className="shrink-0 text-[9px] font-semibold text-muted-foreground">
                {ratingCount} lượt đánh giá
              </span>
            ) : null}
          </div>
        </div>

        <p className="mt-1 line-clamp-3 min-h-12 break-words text-[9px] leading-4 text-muted-foreground">
          {getAIServiceText(service.serviceDescription)}
        </p>

        <div className="mt-1 flex min-h-4 flex-nowrap gap-1 overflow-hidden">
          {visibleSkills.map((skill) => (
            <Badge
              key={skill.skillId}
              variant="secondary"
              className="min-w-0 max-w-[45%] truncate px-1.5 py-0 text-[8px] font-semibold"
            >
              {skill.skillName}
            </Badge>
          ))}
          {hiddenSkillCount > 0 ? (
            <Badge
              variant="secondary"
              className="px-1.5 py-0 text-[8px] font-semibold"
            >
              +{hiddenSkillCount}
            </Badge>
          ) : null}
        </div>

        <div className="mt-1.5 flex min-h-7 items-center gap-1 border-y border-border py-1.5 text-[8px] font-semibold text-muted-foreground">
          <ShieldCheck className="size-3 shrink-0 text-primary" />
          <span className="truncate">Thanh toán được nền tảng bảo vệ</span>
        </div>

        <div className="mt-auto grid min-w-0 grid-cols-2 gap-1.5 pt-2">
          <AIServiceVideoDemoButton
            videoDemo={service.videoDemo}
            compact
            className="h-8 w-full rounded-md"
          />
          <Button
            type="button"
            variant="secondary"
            className="h-8 min-w-0 rounded-md px-1.5 text-[9px] font-bold"
            disabled={!canViewReviews}
            title="Xem đánh giá dịch vụ"
            onClick={() => setIsReviewsOpen(true)}
          >
            <MessageSquareText className="size-3.5 shrink-0" />
            <span className="truncate">Xem đánh giá</span>
          </Button>
          <Button
            type="button"
            className="col-span-2 h-8 min-w-0 rounded-md px-2.5 text-[11px] font-bold"
            onClick={handlePrimary}
          >
            <span className="truncate">
              {viewerRole === "CLIENT" ? "Xem & Mua" : "Xem chi tiết"}
            </span>
            <ExternalLink className="size-3.5 shrink-0" />
          </Button>
        </div>
      </div>

      {canViewReviews ? (
        <ExpertReviewsPanel
          expertProfileId={Number(service.expertProfileId)}
          expertServiceId={service.serviceId}
          open={isReviewsOpen}
          serviceName={service.serviceName}
          onOpenChange={setIsReviewsOpen}
        />
      ) : null}
    </Card>
  );
}

export default AIServiceCard;

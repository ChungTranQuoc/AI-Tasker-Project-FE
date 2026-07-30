import { useState } from "react";

import {
  AIServiceDetailActions,
  AIServiceDetailAssetsSection,
  AIServiceDetailHeader,
  AIServiceDetailMedia,
  AIServiceDetailMeta,
} from "@/components/ai-services/AIServiceDetail";
import ExpertReviewsPanel from "@/components/ratings/ExpertReviewsPanel";
import type { AIService } from "@/types/aiService.type";

type AIServiceDetailContentProps = {
  isExpert: boolean;
  isPurchaseStatusLoading: boolean;
  isPurchased: boolean;
  service: AIService;
};

function AIServiceDetailContent({
  isExpert,
  isPurchaseStatusLoading,
  isPurchased,
  service,
}: AIServiceDetailContentProps) {
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const expertProfileId = Number(service.expertProfileId);
  const canViewReviews = expertProfileId > 0;

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-6">
        <AIServiceDetailHeader onBack={() => window.history.back()} />
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <AIServiceDetailMedia
              serviceName={service.serviceName}
              serviceImage={service.serviceImage}
              videoDemo={service.videoDemo}
              serviceStatus={service.serviceStatus}
            />
            <AIServiceDetailMeta
              serviceName={service.serviceName}
              serviceDescription={service.serviceDescription}
              serviceFee={service.serviceFee}
              currency={service.currency}
              category={service.category}
              skills={service.skills}
              rating={service.rating}
              ratingCount={service.ratingCount}
              canViewReviews={canViewReviews}
              onViewReviews={() => setIsReviewsOpen(true)}
            />
            <AIServiceDetailAssetsSection
              serviceFileResponse={service.serviceFileResponse}
              isExpert={isExpert}
            />
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <AIServiceDetailActions
              service={service}
              isExpert={isExpert}
              isPurchased={isPurchased}
              isPurchaseStatusLoading={isPurchaseStatusLoading}
            />
          </div>
        </div>
      </div>

      {canViewReviews ? (
        <ExpertReviewsPanel
          expertProfileId={expertProfileId}
          expertServiceId={service.serviceId}
          open={isReviewsOpen}
          serviceName={service.serviceName}
          onOpenChange={setIsReviewsOpen}
        />
      ) : null}
    </>
  );
}

export default AIServiceDetailContent;

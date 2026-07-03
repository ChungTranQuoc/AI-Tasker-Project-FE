import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "react-router-dom";

import {
  AIServiceDetailActions,
  AIServiceDetailAssetsSection,
  AIServiceDetailEmpty,
  AIServiceDetailError,
  AIServiceDetailHeader,
  AIServiceDetailMedia,
  AIServiceDetailMeta,
  AIServiceDetailSkeleton,
} from "@/components/ai-services/AIServiceDetail";
import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { ROUTES } from "@/models/routePath";
import { aiServiceApi } from "@/services/aiServiceApi";
import type { AIService } from "@/types/aiService.type";

function AIServiceDetailPageInner({
  isExpert,
  isPurchaseStatusLoading,
  isPurchased,
  service,
}: {
  isExpert: boolean;
  isPurchaseStatusLoading: boolean;
  isPurchased: boolean;
  service: AIService;
}) {
  return (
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
          />
          <AIServiceDetailAssetsSection serviceFileResponse={service.serviceFileResponse} isExpert={isExpert} />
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
  );
}

function AIServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { pathname } = useLocation();
  const isExpert = pathname.startsWith(ROUTES.EXPERT_PAGE);
  const isClient = pathname.startsWith(ROUTES.CLIENT_PAGE);

  const serviceIdValue = Number(serviceId);
  const isServiceIdValid = Number.isInteger(serviceIdValue) && serviceIdValue > 0;
  const purchasedServicesQuery = useMyPurchasedAIServices(
    isClient && isServiceIdValid,
  );

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["ai-service-detail", serviceIdValue],
    queryFn: () => aiServiceApi.getPublicAIServiceDetail(serviceIdValue),
    enabled: isServiceIdValid,
  });

  if (!isServiceIdValid) {
    return <AIServiceDetailEmpty />;
  }

  if (isLoading) return <AIServiceDetailSkeleton />;
  if (isError) return <AIServiceDetailError onRetry={refetch} />;
  if (!data) return <AIServiceDetailEmpty />;

  const isPurchased = Boolean(
    purchasedServicesQuery.data?.some(
      (service) =>
        (service.serviceId ?? service.expertService?.serviceId) ===
        serviceIdValue,
    ),
  );

  return (
    <AIServiceDetailPageInner
      service={data}
      isExpert={isExpert}
      isPurchased={isPurchased}
      isPurchaseStatusLoading={purchasedServicesQuery.isLoading}
    />
  );
}

export default AIServiceDetailPage;

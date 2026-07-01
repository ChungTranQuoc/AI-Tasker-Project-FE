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
import { Separator } from "@/components/ui/separator";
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
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <AIServiceDetailHeader onBack={() => window.history.back()} />
      <div className="mt-6 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <AIServiceDetailMedia
            serviceName={service.serviceName}
            serviceImage={service.serviceImage}
            videoDemo={service.videoDemo}
            serviceStatus={service.serviceStatus}
          />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <AIServiceDetailMeta
            serviceName={service.serviceName}
            serviceDescription={service.serviceDescription}
            serviceFee={service.serviceFee}
            currency={service.currency}
            category={service.category}
            skills={service.skills}
          />
        </div>
      </div>
      <Separator className="my-8" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <AIServiceDetailAssetsSection serviceFileResponse={service.serviceFileResponse} isExpert={isExpert} />
        </div>
        <div className="lg:col-span-1">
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

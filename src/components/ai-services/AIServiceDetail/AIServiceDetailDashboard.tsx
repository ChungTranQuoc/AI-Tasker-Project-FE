import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "react-router-dom";

import {
  AIServiceDetailEmpty,
  AIServiceDetailError,
  AIServiceDetailSkeleton,
} from "@/components/ai-services/AIServiceDetail";
import AIServiceDetailContent from "@/components/ai-services/AIServiceDetail/AIServiceDetailContent";
import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { usePublicAIServiceAuthors } from "@/hooks/usePublicAIServiceAuthors";
import { ROUTES } from "@/models/routePath";
import { aiServiceApi } from "@/services/aiServiceApi";

function AIServiceDetailDashboard() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { pathname } = useLocation();
  const isExpert = pathname.startsWith(ROUTES.EXPERT_PAGE);
  const isClient = pathname.startsWith(ROUTES.CLIENT_PAGE);

  const serviceIdValue = Number(serviceId);
  const isServiceIdValid = Number.isInteger(serviceIdValue) && serviceIdValue > 0;
  const purchasedServicesQuery = useMyPurchasedAIServices(
    isClient && isServiceIdValid,
  );
  const publicServicesQuery = usePublicAIServiceAuthors();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: aiServicesQueryKeys.detail(serviceIdValue),
    queryFn: () => aiServiceApi.getPublicAIServiceDetail(serviceIdValue),
    enabled: isServiceIdValid,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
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
  const publicService = publicServicesQuery.data?.find(
    (service) => service.serviceId === serviceIdValue,
  );
  const service = {
    ...data,
    expertProfileId:
      publicService?.expertProfileId ?? data.expertProfileId ?? undefined,
    rating: publicService?.rating ?? data.rating ?? null,
    ratingCount: publicService?.ratingCount ?? data.ratingCount ?? 0,
  };

  return (
    <AIServiceDetailContent
      service={service}
      isExpert={isExpert}
      isPurchased={isPurchased}
      isPurchaseStatusLoading={purchasedServicesQuery.isLoading}
    />
  );
}

export default AIServiceDetailDashboard;

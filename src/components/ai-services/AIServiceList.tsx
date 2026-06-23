import { useCallback } from "react";

import AIServiceCard from "@/components/ai-services/AIServiceCard";
import {
  AIServiceEmpty,
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import InfiniteScrollSentinel from "@/components/common/InfiniteScrollSentinel";
import type { User } from "@/models/user";
import type { AIService } from "@/types/aiService.type";

type Props = {
  services: AIService[];
  viewerRole: User["role"];
  isLoading: boolean;
  isError: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  refetch: () => void;
};

function AIServiceList({
  services,
  viewerRole,
  isLoading,
  isError,
  hasNextPage,
  fetchNextPage,
  refetch,
}: Props) {
  const loadMore = useCallback(() => {
    if (hasNextPage) fetchNextPage();
  }, [fetchNextPage, hasNextPage]);

  if (isLoading) return <AIServiceLoading />;
  if (isError) return <AIServiceError onRetry={refetch} />;
  if (services.length === 0) return <AIServiceEmpty />;

  return (
    <section className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {services.length} services loaded
      </p>
      {services.map((service) => (
        <AIServiceCard
          key={service.serviceId}
          service={service}
          actionLabel={viewerRole === "CLIENT" ? "Buy Service" : "View Details"}
        />
      ))}
      <InfiniteScrollSentinel
        disabled={!hasNextPage}
        onIntersect={loadMore}
      />
      {!hasNextPage && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          You have reached the end
        </p>
      )}
    </section>
  );
}

export default AIServiceList;

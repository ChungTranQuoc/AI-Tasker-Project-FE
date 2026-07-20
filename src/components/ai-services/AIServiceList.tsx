import { useCallback } from "react";

import AIServiceCard from "@/components/ai-services/AIServiceCard";
import {
  AIServiceEmpty,
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import InfiniteScrollSentinel from "@/components/common/InfiniteScrollSentinel";
import type { AIService } from "@/types/aiService.type";

type Props = {
  services: AIService[];
  isLoading: boolean;
  isError: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  refetch: () => void;
};

function AIServiceList({
  services,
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
  if (services.length === 0 && !hasNextPage) return <AIServiceEmpty />;

  return (
    <section className="space-y-4">
      {services.length > 0 ? (
        <>
          <p className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground">
            {services.length} services loaded
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] items-stretch gap-3">
            {services.map((service) => (
              <AIServiceCard key={service.serviceId} service={service} />
            ))}
          </div>
        </>
      ) : (
        <p className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          Looking for more available services...
        </p>
      )}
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

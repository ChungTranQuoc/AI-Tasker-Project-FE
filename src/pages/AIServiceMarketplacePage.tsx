import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import AIServiceList from "@/components/ai-services/AIServiceList";
import SearchInput from "@/components/common/SearchInput";
import AIServiceFilters from "@/components/ai-services/AIServiceFilters";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useInfiniteAIServices } from "@/hooks/useInfiniteAIServices";
import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { ROUTES } from "@/models/routePath";
import type { AIServiceFilter } from "@/types/aiService.type";
import type { SortDirection } from "@/types/jobpost.type";

function AIServiceMarketplacePage() {
  const { pathname } = useLocation();
  const isClient = pathname.startsWith(ROUTES.CLIENT_PAGE);
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState<SortDirection>("DESCENDING");
  const [filter, setFilter] = useState<AIServiceFilter>({
    categoryId: 0,
    skillIds: [],
    feeFrom: 0,
    feeTo: 0,
  });
  const debouncedSearch = useDebouncedValue(search);
  const {
    services,
    isLoading,
    isError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteAIServices({
    search: debouncedSearch,
    filter,
    sortDirection,
    size: 10,
  });
  const purchasedServicesQuery = useMyPurchasedAIServices(isClient);

  const purchasedServiceIds = useMemo(
    () =>
      new Set(
        (purchasedServicesQuery.data ?? [])
          .map((service) => service.serviceId ?? service.expertService?.serviceId)
          .filter((serviceId): serviceId is number => Number.isFinite(serviceId)),
      ),
    [purchasedServicesQuery.data],
  );

  const availableServices = useMemo(
    () =>
      isClient
        ? services.filter((service) => !purchasedServiceIds.has(service.serviceId))
        : services,
    [isClient, purchasedServiceIds, services],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">AI Service Marketplace</h1>
          <p className="mt-1 text-muted-foreground">
            Discover ready-to-use AI services from experts
          </p>
        </div>
        <Select
          value={sortDirection}
          onValueChange={(value) =>
            setSortDirection(value as SortDirection)
          }
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort services" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DESCENDING">Sort by: Newest</SelectItem>
            <SelectItem value="ASCENDING">Sort by: Oldest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <SearchInput
        containerClassName="max-w-xl"
        className="h-11 rounded-full"
        placeholder="Search AI services, skills, or categories..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <AIServiceFilters value={filter} onChange={setFilter} />
        <AIServiceList
          services={availableServices}
          isLoading={isLoading || (isClient && purchasedServicesQuery.isLoading)}
          isError={isError || (isClient && purchasedServicesQuery.isError)}
          hasNextPage={Boolean(hasNextPage)}
          fetchNextPage={fetchNextPage}
          refetch={() => {
            void refetch();
            if (isClient) {
              void purchasedServicesQuery.refetch();
            }
          }}
        />
      </div>
    </div>
  );
}

export default AIServiceMarketplacePage;

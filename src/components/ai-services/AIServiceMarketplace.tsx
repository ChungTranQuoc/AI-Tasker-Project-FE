import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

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
import { usePublicAIServiceAuthors } from "@/hooks/usePublicAIServiceAuthors";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import type {
  AIServiceFilter,
  ClientServiceResponse,
} from "@/types/aiService.type";
import type { SortDirection } from "@/types/jobpost.type";

function getPurchasedServiceId(service: ClientServiceResponse) {
  return service.serviceId ?? service.expertService?.serviceId ?? null;
}

function AIServiceMarketplace() {
  const { pathname } = useLocation();
  const currentUserRole = useSelector(
    (state: RootState) => state.currentUser?.role,
  );
  const isClient = pathname.startsWith(ROUTES.CLIENT_PAGE);
  const normalizedRole = String(currentUserRole ?? "").toUpperCase();
  const shouldLoadPurchasedServices =
    isClient || normalizedRole === "CLIENT";
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState<SortDirection>("DESCENDING");
  const [filter, setFilter] = useState<AIServiceFilter>({
    categoryId: 0,
    skillIds: [],
    feeFrom: 0,
    feeTo: 0,
    minRating: 0,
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
  const purchasedServicesQuery = useMyPurchasedAIServices(
    shouldLoadPurchasedServices,
  );
  const publicAIServiceAuthorsQuery = usePublicAIServiceAuthors();

  const servicesWithAuthors = useMemo(() => {
    const authorByServiceId = new Map(
      (publicAIServiceAuthorsQuery.data ?? []).map((service) => [
        service.serviceId,
        service,
      ]),
    );

    return services.map((service) => {
      const author = authorByServiceId.get(service.serviceId);

      return {
        ...service,
        expertProfileId:
          author?.expertProfileId ?? service.expertProfileId ?? undefined,
        expertUserId: author?.expertUserId ?? service.expertUserId ?? undefined,
        expertName: author?.expertName?.trim() || null,
        expertAvatarUrl:
          author?.expertAvatarUrl?.trim() || null,
        rating: author?.rating ?? service.rating ?? null,
        ratingCount: author?.ratingCount ?? service.ratingCount ?? 0,
      };
    });
  }, [publicAIServiceAuthorsQuery.data, services]);

  const ratingFilteredServices = useMemo(
    () =>
      filter.minRating > 0
        ? servicesWithAuthors.filter(
            (service) => {
              const rating = service.rating ?? 0;
              return (
                rating >= filter.minRating &&
                (filter.minRating === 5
                  ? rating <= 5
                  : rating < filter.minRating + 1)
              );
            },
          )
        : servicesWithAuthors,
    [filter.minRating, servicesWithAuthors],
  );

  const purchasedServiceIds = useMemo(
    () =>
      new Set(
        (purchasedServicesQuery.data ?? [])
          .map(getPurchasedServiceId)
          .filter((serviceId): serviceId is number => Number.isFinite(serviceId)),
      ),
    [purchasedServicesQuery.data],
  );

  const availableServices = useMemo(
    () =>
      shouldLoadPurchasedServices && !purchasedServicesQuery.isError
        ? ratingFilteredServices.filter(
            (service) => !purchasedServiceIds.has(service.serviceId),
          )
        : ratingFilteredServices,
    [
      purchasedServiceIds,
      purchasedServicesQuery.isError,
      ratingFilteredServices,
      shouldLoadPurchasedServices,
    ],
  );

  return (
    <div className="app-page-shell">
      <div className="app-page-header">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Chợ dịch vụ AI
          </h1>
          <p className="mt-1 text-muted-foreground">
            Khám phá các dịch vụ AI sẵn sàng sử dụng từ chuyên gia
          </p>
        </div>
      </div>

      <div className="app-card grid gap-3 bg-card/95 p-4 backdrop-blur md:grid-cols-[minmax(0,1fr)_180px]">
        <SearchInput
          containerClassName="min-w-0"
          className="h-11 rounded-md bg-white"
          placeholder="Tìm dịch vụ AI, kỹ năng hoặc danh mục..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select
          value={sortDirection}
          onValueChange={(value) =>
            setSortDirection(value as SortDirection)
          }
        >
          <SelectTrigger className="h-11 w-full rounded-md bg-white">
            <SelectValue placeholder="Sắp xếp dịch vụ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DESCENDING">Sắp xếp: Mới nhất</SelectItem>
            <SelectItem value="ASCENDING">Sắp xếp: Cũ nhất</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <AIServiceFilters value={filter} onChange={setFilter} />
        <AIServiceList
          services={availableServices}
          isLoading={
            isLoading ||
            (shouldLoadPurchasedServices && purchasedServicesQuery.isLoading)
          }
          isError={isError}
          hasNextPage={Boolean(hasNextPage)}
          fetchNextPage={fetchNextPage}
          refetch={() => {
            void refetch();
            if (shouldLoadPurchasedServices) {
              void purchasedServicesQuery.refetch();
            }
          }}
        />
      </div>
    </div>
  );
}

export default AIServiceMarketplace;

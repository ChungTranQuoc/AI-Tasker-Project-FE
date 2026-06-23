import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { aiServiceApi } from "@/services/aiServiceApi";
import type { JobPostFilter, SortDirection } from "@/types/jobpost.type";

type Params = {
  search: string;
  filter: JobPostFilter;
  sortDirection: SortDirection;
  size?: number;
};

export function useInfiniteAIServices({
  search,
  filter,
  sortDirection,
  size = 10,
}: Params) {
  const [visibleCount, setVisibleCount] = useState(size);
  const query = useQuery({
    queryKey: ["ai-services"],
    queryFn: aiServiceApi.getPublicAIServices,
  });

  const filteredServices = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return (query.data ?? [])
      .filter((service) => {
        const matchesSearch =
          !normalizedSearch ||
          [
            service.serviceName,
            service.serviceDescription,
            service.category?.categoryName,
            ...service.skills.map((skill) => skill.skillName),
          ].some((value) => value?.toLowerCase().includes(normalizedSearch));

        const serviceSkillIds = service.skills.map((skill) => skill.skillId);
        const matchesSkills =
          filter.skillIds.length === 0 ||
          filter.skillIds.every((skillId) =>
            serviceSkillIds.includes(skillId),
          );
        const matchesMinimum =
          filter.budgetFrom === 0 ||
          service.serviceFee >= filter.budgetFrom;
        const matchesMaximum =
          filter.budgetTo === 0 ||
          service.serviceFee <= filter.budgetTo;

        return (
          matchesSearch &&
          matchesSkills &&
          matchesMinimum &&
          matchesMaximum
        );
      })
      .sort((first, second) =>
        sortDirection === "DESCENDING"
          ? second.serviceId - first.serviceId
          : first.serviceId - second.serviceId,
      );
  }, [
    filter.budgetFrom,
    filter.budgetTo,
    filter.skillIds,
    query.data,
    search,
    sortDirection,
  ]);

  const services = filteredServices.slice(0, visibleCount);
  const hasNextPage = visibleCount < filteredServices.length;
  const fetchNextPage = useCallback(() => {
    setVisibleCount((current) =>
      Math.min(current + size, filteredServices.length),
    );
  }, [filteredServices.length, size]);

  return {
    ...query,
    services,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage: false,
  };
}

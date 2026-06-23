import { useState } from "react";
import { useLocation } from "react-router-dom";

import AIServiceList from "@/components/ai-services/AIServiceList";
import SearchInput from "@/components/common/SearchInput";
import JobPostFilters from "@/components/job-posts/JobPostFilters";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useInfiniteAIServices } from "@/hooks/useInfiniteAIServices";
import { ROUTES } from "@/models/routePath";
import type { JobPostFilter, SortDirection } from "@/types/jobpost.type";

function AIServiceMarketplacePage() {
  const { pathname } = useLocation();
  const viewerRole = pathname.startsWith(ROUTES.CLIENT_PAGE)
    ? "CLIENT"
    : "EXPERT";
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] =
    useState<SortDirection>("DESCENDING");
  const [filter, setFilter] = useState<JobPostFilter>({
    skillIds: [],
    budgetFrom: 0,
    budgetTo: 0,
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
        <JobPostFilters value={filter} onChange={setFilter} />
        <AIServiceList
          services={services}
          viewerRole={viewerRole}
          isLoading={isLoading}
          isError={isError}
          hasNextPage={hasNextPage}
          fetchNextPage={fetchNextPage}
          refetch={refetch}
        />
      </div>
    </div>
  );
}

export default AIServiceMarketplacePage;

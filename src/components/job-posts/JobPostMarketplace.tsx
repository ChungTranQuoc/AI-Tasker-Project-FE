import { useState } from "react";
import { useSelector } from "react-redux";

import SearchInput from "@/components/common/SearchInput";
import JobApplicationDialog from "@/components/job-applications/JobApplicationDialog";
import JobPostFilters from "@/components/job-posts/JobPostFilters";
import JobPostList from "@/components/job-posts/JobPostList";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useInfiniteJobPosts } from "@/hooks/useInfiniteJobPosts";
import type { RootState } from "@/redux/store";
import type { JobPostFilter, SortDirection } from "@/types/jobpost.type";
import {
  getExpertVerificationMessage,
  isExpertVerified,
} from "@/utils/expertProfile";
import { toast } from "react-toastify";

function JobPostMarketplace() {
  const currentUser = useSelector((state: RootState) => state.currentUser);
  const role = currentUser?.role;
  const canSendProposal =
    role !== "EXPERT" || isExpertVerified(currentUser?.expertProfile);
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] =
    useState<SortDirection>("DESCENDING");
  const [filter, setFilter] = useState<JobPostFilter>({
    skillIds: [],
    budgetFrom: 0,
    budgetTo: 0,
  });
  const [selectedJobPostId, setSelectedJobPostId] = useState<number | null>(
    null,
  );

  // Trì hoãn giá trị search để tránh gọi API liên tục khi người dùng đang gõ.
  const debouncedSearch = useDebouncedValue(search);

  // Gọi API danh sách job post theo kiểu phân trang vô hạn.
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteJobPosts({
      search: debouncedSearch,
      filter,
      sortDirection,
      size: 10,
    });

  const jobPosts = data?.pages.flatMap((page) => page.content) ?? [];

  return (
    <div className="app-page-shell">
      <div className="app-page-header">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Browse Job Posts
          </h1>

          <p className="mt-1 text-muted-foreground">
            Find the perfect AI project for your skills
          </p>
        </div>
      </div>

      <div className="app-card sticky top-20 z-30 grid gap-3 bg-card/95 p-4 backdrop-blur md:grid-cols-[minmax(0,1fr)_180px]">
        <SearchInput
          containerClassName="min-w-0"
          className="h-11 rounded-md bg-white"
          placeholder="Search for jobs, skills, or projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          value={sortDirection}
          onValueChange={(value) => setSortDirection(value as SortDirection)}
        >
          <SelectTrigger className="h-11 w-full rounded-md bg-white">
            <SelectValue className="Sort by" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="DESCENDING">Sort by: Newest</SelectItem>
            <SelectItem value="ASCENDING">Sort by: Oldest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <JobPostFilters value={filter} onChange={setFilter} />

        <JobPostList
          jobPosts={jobPosts}
          viewerRole={role as "CLIENT" | "EXPERT"}
          canSendProposal={canSendProposal}
          isLoading={isLoading}
          isFetchingNextPage={isFetchingNextPage}
          hasNextPage={Boolean(hasNextPage)}
          fetchNextPage={fetchNextPage}
          onSendProposal={(jobPostId) => {
            if (!canSendProposal) {
              toast.error(getExpertVerificationMessage(currentUser?.expertProfile));
              return;
            }

            setSelectedJobPostId(jobPostId);
          }}
        />
      </div>
      <JobApplicationDialog
        jobPostId={selectedJobPostId}
        open={selectedJobPostId !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            setSelectedJobPostId(null);
          }
        }}
      />
    </div>
  );
}

export default JobPostMarketplace;

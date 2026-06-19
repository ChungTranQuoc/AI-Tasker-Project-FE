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

import { useState } from "react";
import { useSelector } from "react-redux";

function JobPostPage() {
  const role = useSelector((state: RootState) => state.currentUser?.role);
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] =
    useState<SortDirection>("DESCENDING");
  const [filter, setFilter] = useState<JobPostFilter>({
    skillIds: [],
    budgetFrom: 0,
    budgetTo: 0,
  });

  //=====giúp trì hoãn giá trị search, tránh gọi API liên tục khi người dùng đang gõ.=======
  const debouncedSearch = useDebouncedValue(search);

  //=====useInfiniteJobPosts(...): hook gọi API danh sách job post theo kiểu phân trang vô hạn.=====
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteJobPosts({
      search: debouncedSearch,
      filter,
      sortDirection,
      size: 10,
    });

  const jobPosts = data?.pages.flatMap((page) => page.content) ?? [];

const [selectedJobPostId, setSelectedJobPostId] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Browse Job Posts
          </h1>

          <p className="mt-1 text-muted-foreground">
            Find the perfect AI project for your skills
          </p>
        </div>

        <Select
          value={sortDirection}
          onValueChange={(value) => setSortDirection(value as SortDirection)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue className="Sort by" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="DESCENDING">Sort by: Newest</SelectItem>
            <SelectItem value="ASCENDING">Sort by: oldest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <SearchInput
        containerClassName="max-w-xl"
        className="h-11 rounded-full"
        placeholder="Search for jobs, skills, or projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <JobPostFilters value={filter} onChange={setFilter} />

        <JobPostList
          jobPosts={jobPosts}
          viewerRole={role as "CLIENT" | "EXPERT"}
          isLoading={isLoading}
          isFetchingNextPage={isFetchingNextPage}
          hasNextPage={Boolean(hasNextPage)}
          fetchNextPage={fetchNextPage}
          onViewDetail={(jobPostId) => {
            console.log("view Detail", jobPostId);
          }}
          onSendProposal={(jobPostId) => {
            // Chọn job sẽ làm dialog mở ra.
            setSelectedJobPostId(jobPostId);
          }}
        />
      </div>
      <JobApplicationDialog
        jobPostId={selectedJobPostId}
        open={selectedJobPostId !== null}
        onOpenChange={(nextOpen) => {
          // Khi dialog đóng, bỏ jobPostId đang chọn.
          if (!nextOpen) {
            setSelectedJobPostId(null);
          }
        }}
      />
    </div>
  );
}

export default JobPostPage;

import type { User } from "@/models/user";
import type { JobPost } from "@/types/jobpost.type";
import { useCallback } from "react";
import { Spinner } from "../ui/spinner";
import { Card, CardContent } from "../ui/card";
import JobPostCard from "./JobPostCard";
import InfiniteScrollSentinel from "../common/InfiniteScrollSentinel";

type JobPostListProps = {
  jobPosts: JobPost[];
  viewerRole: User["role"];
  canSendProposal?: boolean;
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  onSendProposal: (jobPostId: number) => void;
};

function JobPostList({
  jobPosts,
  viewerRole,
  canSendProposal = true,
  isLoading,
  isFetchingNextPage,
  hasNextPage,
  fetchNextPage,
  onSendProposal,
}: JobPostListProps) {
  const loadMore = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Spinner />
      </div>
    );
  }

  if (jobPosts.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-muted-foreground">
          Không tìm thấy dự án
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="space-y-4">
      <p className="rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground">
        {jobPosts.length} dự án đã tải
      </p>

      {jobPosts.map((jobPost) => (
        <JobPostCard
          key={jobPost.jobPostId}
          jobPost={jobPost}
          viewerRole={viewerRole}
          canSendProposal={canSendProposal}
          onSendProposal={onSendProposal}
        />
      ))}

      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner />
        </div>
      )}

      <InfiniteScrollSentinel
        disabled={!hasNextPage || isFetchingNextPage}
        onIntersect={loadMore}
      />

      {!hasNextPage && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Bạn đã xem hết danh sách
        </p>
      )}
    </section>
  );
}

export default JobPostList;

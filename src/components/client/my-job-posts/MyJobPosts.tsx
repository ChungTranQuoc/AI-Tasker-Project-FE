import useMyJobPosts from "@/hooks/useMyJobPosts";
import { useMyProjects } from "@/hooks/useMyProjects";
import { useMemo } from "react";

import MyJobPostCard from "./MyJobPostCard";
import MyJobPostsPagination from "./MyJobPostsPagination";
import {
  MyJobPostsEmpty,
  MyJobPostsError,
  MyJobPostsLoading,
} from "./MyJobPostsState";

function MyJobPosts() {
  const {
    currentPage,
    data,
    isError,
    isLoading,
    jobPostsOnPage,
    nextPage,
    previousPage,
    refetch,
    totalPages,
  } = useMyJobPosts();
  const projectsQuery = useMyProjects("", !isLoading && !isError);
  const projectsByJobPostId = useMemo(() => {
    const projects = projectsQuery.data ?? [];

    return new Map(
      projects
        .filter((project) => project.jobPostId != null)
        .map((project) => [project.jobPostId, project]),
    );
  }, [projectsQuery.data]);

  const statusSummary = useMemo(() => {
    const publicCount = data.filter((item) => item.jobPostStatus === "OPEN").length;
    const hiddenCount = data.filter((item) => item.jobPostStatus === "HIDDEN").length;
    const closedCount = data.filter((item) => item.jobPostStatus === "CLOSED").length;
    const applicationCount = data.reduce(
      (sum, item) => sum + (item.applicationCount ?? 0),
      0,
    );

    return [
      { label: "Tất cả", value: data.length },
      { label: "Công khai", value: publicCount },
      { label: "Đã ẩn", value: hiddenCount },
      { label: "Đã đóng", value: closedCount },
      { label: "Hồ sơ ứng tuyển", value: applicationCount },
    ];
  }, [data]);

  return (
    <div className="app-page-shell">
      <div className="app-page-header">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          Bài đăng dự án của tôi
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quản lý yêu cầu đã đăng, hoạt động đề xuất và việc tiếp nhận dự án.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {statusSummary.map((item) => (
            <div key={item.label} className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 text-2xl font-black text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {isLoading ? (
        <MyJobPostsLoading />
      ) : isError ? (
        <MyJobPostsError onRetry={refetch} />
      ) : jobPostsOnPage.length ? (
        <>
          <div className="space-y-5">
            {jobPostsOnPage.map((jobPost) => (
              <MyJobPostCard
                key={jobPost.jobPostId}
                jobPost={jobPost}
                relatedProject={projectsByJobPostId.get(jobPost.jobPostId)}
              />
            ))}
          </div>

          <MyJobPostsPagination
            currentPage={currentPage}
            itemCount={data.length}
            pageItemCount={jobPostsOnPage.length}
            totalPages={totalPages}
            onNextPage={nextPage}
            onPreviousPage={previousPage}
          />
        </>
      ) : (
        <MyJobPostsEmpty />
      )}
    </div>
  );
}

export default MyJobPosts;

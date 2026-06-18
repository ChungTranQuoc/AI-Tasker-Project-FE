import useMyJobPosts from "@/hooks/useMyJobPosts";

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Job Posts</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage and track all job posts you have created
        </p>
      </div>

      {isLoading ? (
        <MyJobPostsLoading />
      ) : isError ? (
        <MyJobPostsError onRetry={refetch} />
      ) : jobPostsOnPage.length ? (
        <>
          <div className="space-y-5">
            {jobPostsOnPage.map((jobPost) => (
              <MyJobPostCard key={jobPost.jobPostId} jobPost={jobPost} />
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

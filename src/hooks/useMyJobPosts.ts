import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { myJobPostApi } from "@/services/myJobPostApi";

// Hook tùy chỉnh quản lý logic lấy và phân trang job post của user.
const PAGE_SIZE = 5; // Số lượng job post hiển thị trên mỗi trang.

function useMyJobPosts() {
  const [page, setPage] = useState(1);

  const { data: rawData = [], isError, isLoading, refetch } = useQuery({
    queryKey: ["my-job-posts"],
    queryFn: myJobPostApi.getMyJobPosts,
  });

  // Sắp xếp mới nhất trước theo createdAt, fallback về updatedAt rồi jobPostId.
  const data = useMemo(() => {
    return [...rawData].sort((a, b) => {
      const aTime =
        a.createdAt ??
        a.createAt ??
        a.updatedAt ??
        a.updateAt ??
        String(a.jobPostId).padStart(20, "0");
      const bTime =
        b.createdAt ??
        b.createAt ??
        b.updatedAt ??
        b.updateAt ??
        String(b.jobPostId).padStart(20, "0");
      return bTime.localeCompare(aTime);
    });
  }, [rawData]);

  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const jobPostsOnPage = data.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const previousPage = () => {
    setPage((prev) => Math.max(1, prev - 1));
  };

  const nextPage = () => {
    setPage((prev) => Math.min(totalPages, prev + 1));
  };

  return {
    currentPage,
    data,
    jobPostsOnPage,
    isError,
    isLoading,
    nextPage,
    previousPage,
    refetch,
    totalPages,
  };
}

export default useMyJobPosts;

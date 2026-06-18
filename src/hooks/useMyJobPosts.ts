import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { myJobPostApi } from "@/services/myJobPostApi";

// Custom hook de quan ly logic lien quan den viec lay va phan trang job posts cua user.
const PAGE_SIZE = 5; // so luong job post hien thi tren moi trang la 5

function useMyJobPosts() {
  const [page, setPage] = useState(1);

  const { data = [], isError, isLoading, refetch } = useQuery({
    queryKey: ["my-job-posts"],
    queryFn: myJobPostApi.getMyJobPosts,
  });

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

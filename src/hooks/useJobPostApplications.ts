import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { applicationApi } from "@/services/applicationApi";
import type { ApiError } from "@/types/ApiError.type";
import type { JobPostApplicationsResponse } from "@/types/application.type";

type UseJobPostApplicationsOptions = {
  jobPostId: number;
  enabled?: boolean;
};

/**
 * Lấy toàn bộ application của một job post và chuẩn hóa các trạng thái query
 * để component giao diện không cần biết chi tiết của React Query.
 */
export function useJobPostApplications({
  jobPostId,
  enabled = true,
}: UseJobPostApplicationsOptions) {
  const query = useQuery<JobPostApplicationsResponse, ApiError>({
    queryKey: ["job-post-applications", jobPostId],
    queryFn: () => applicationApi.getJobPostApplications(jobPostId),
    enabled: enabled && jobPostId > 0,
    retry: 1,
  });

  /**
   * Toast là side effect của lỗi; trạng thái lỗi vẫn được trả về để UI
   * hiển thị nút retry.
   */
  useEffect(() => {
    if (!query.isError) return;

    const message =
      query.error.response?.data?.messages ??
      query.error.response?.data?.message ??
      "Tải hồ sơ ứng tuyển thất bại";

    toast.error(message);
  }, [query.error, query.isError]);

  return {
    applications: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}

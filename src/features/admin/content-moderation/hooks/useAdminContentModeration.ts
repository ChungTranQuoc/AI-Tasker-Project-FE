import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { filterAIServices } from "@/features/admin/content-moderation/api/filterAIServices";
import { filterJobPosts } from "@/features/admin/content-moderation/api/filterJobPosts";
import { removeAIService } from "@/features/admin/content-moderation/api/removeAIService";
import { removeJobPost } from "@/features/admin/content-moderation/api/removeJobPost";
import type {
  AdminAIServiceFilterRequest,
  AdminContentModerationPayload,
  AdminJobPostFilterRequest,
  AIServiceStatusFilter,
  ContentTab,
  JobPostStatusFilter,
  ModerationTarget,
} from "@/features/admin/content-moderation/types/adminContentModeration.type";
import { adminUsersQueryKeys } from "@/hooks/useAdminUsers";
import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { getApiErrorMessage } from "@/utils/apiErrorMessage";

const PAGE_SIZE = 20;
export const adminJobPostsQueryKey = ["admin", "content", "job-posts"] as const;
export const adminAIServicesQueryKey = [
  "admin",
  "content",
  "ai-services",
] as const;

export const useAdminContentModeration = () => {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<ContentTab>("JOB_POST");
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [jobPostStatus, setJobPostStatus] =
    useState<JobPostStatusFilter>("ALL");
  const [aiServiceStatus, setAIServiceStatus] =
    useState<AIServiceStatusFilter>("ALL");
  const [jobPostPage, setJobPostPage] = useState(0);
  const [aiServicePage, setAIServicePage] = useState(0);
  const [moderationTarget, setModerationTarget] =
    useState<ModerationTarget | null>(null);

  const jobPostRequest = useMemo<AdminJobPostFilterRequest>(
    () => ({
      page: jobPostPage,
      size: PAGE_SIZE,
      sortBy: "createAt",
      sortDirection: "DESCENDING",
      search: search || undefined,
      jobPostStatus: jobPostStatus === "ALL" ? undefined : jobPostStatus,
    }),
    [jobPostPage, jobPostStatus, search],
  );

  const aiServiceRequest = useMemo<AdminAIServiceFilterRequest>(
    () => ({
      page: aiServicePage,
      size: PAGE_SIZE,
      sortBy: "createAt",
      sortDirection: "DESCENDING",
      search: search || undefined,
      serviceStatus:
        aiServiceStatus === "ALL" ? undefined : aiServiceStatus,
    }),
    [aiServicePage, aiServiceStatus, search],
  );

  const jobPostsQuery = useQuery({
    queryKey: [...adminJobPostsQueryKey, jobPostRequest],
    queryFn: () => filterJobPosts(jobPostRequest),
    enabled: tab === "JOB_POST",
  });
  const aiServicesQuery = useQuery({
    queryKey: [...adminAIServicesQueryKey, aiServiceRequest],
    queryFn: () => filterAIServices(aiServiceRequest),
    enabled: tab === "AI_SERVICE",
  });

  const removeJobPostMutation = useMutation({
    mutationFn: removeJobPost,
    onSuccess: async () => {
      toast.success("Đã gỡ bài đăng dự án");
      setModerationTarget(null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminJobPostsQueryKey }),
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["job-posts"] }),
        queryClient.invalidateQueries({ queryKey: ["my-job-posts"] }),
      ]);
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Xóa bài đăng dự án thất bại")),
  });

  const removeAIServiceMutation = useMutation({
    mutationFn: removeAIService,
    onSuccess: async () => {
      toast.success("Đã gỡ dịch vụ AI");
      setModerationTarget(null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminAIServicesQueryKey }),
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["my-ai-services"] }),
      ]);
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Xóa dịch vụ AI thất bại")),
  });

  const submitSearch = () => {
    setSearch(searchDraft.trim());
    setJobPostPage(0);
    setAIServicePage(0);
  };

  const changeJobPostStatus = (status: JobPostStatusFilter) => {
    setJobPostStatus(status);
    setJobPostPage(0);
  };

  const changeAIServiceStatus = (status: AIServiceStatusFilter) => {
    setAIServiceStatus(status);
    setAIServicePage(0);
  };

  const refresh = () => {
    if (tab === "JOB_POST") {
      void jobPostsQuery.refetch();
    } else {
      void aiServicesQuery.refetch();
    }
  };

  const goPreviousPage = () => {
    if (tab === "JOB_POST") {
      setJobPostPage((current) => Math.max(current - 1, 0));
    } else {
      setAIServicePage((current) => Math.max(current - 1, 0));
    }
  };

  const goNextPage = () => {
    if (tab === "JOB_POST") {
      setJobPostPage((current) => current + 1);
    } else {
      setAIServicePage((current) => current + 1);
    }
  };

  const confirmModeration = (payload: AdminContentModerationPayload) => {
    if (!moderationTarget) return;

    if (moderationTarget.type === "JOB_POST") {
      removeJobPostMutation.mutate({
        jobPostId: moderationTarget.item.jobPostId,
        payload,
      });
    } else {
      removeAIServiceMutation.mutate({
        serviceId: moderationTarget.item.serviceId,
        payload,
      });
    }
  };

  return {
    aiServiceStatus,
    aiServicesQuery,
    changeAIServiceStatus,
    changeJobPostStatus,
    confirmModeration,
    currentMeta:
      tab === "JOB_POST"
        ? jobPostsQuery.data?.metaData
        : aiServicesQuery.data?.metaData,
    goNextPage,
    goPreviousPage,
    isFetching:
      tab === "JOB_POST" ? jobPostsQuery.isFetching : aiServicesQuery.isFetching,
    isLoading:
      tab === "JOB_POST" ? jobPostsQuery.isLoading : aiServicesQuery.isLoading,
    isRemovePending:
      removeJobPostMutation.isPending || removeAIServiceMutation.isPending,
    aiServicePage,
    jobPostPage,
    jobPostStatus,
    jobPostsQuery,
    moderationTarget,
    refresh,
    searchDraft,
    setModerationTarget,
    setSearchDraft,
    setTab,
    submitSearch,
    tab,
  };
};

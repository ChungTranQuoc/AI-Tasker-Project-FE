import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { adminDisputesQueryKey, myDisputesQueryKey } from "@/hooks/useDisputes";
import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import { conversationApi } from "@/services/conversationApi";
import { disputeApi } from "@/services/disputeApi";
import { projectApi } from "@/services/projectApi";
import type { ApiError } from "@/types/ApiError.type";
import type { ConversationResponse } from "@/types/message.type";
import type {
  CreateDisputeRequest,
  DisputeResponse,
} from "@/types/dispute.type";
import type { ProjectMilestone } from "@/types/project.type";

export const projectDetailQueryKey = (projectId: number) =>
  ["project-detail", projectId] as const;

export const projectMilestoneQueryKey = (projectId: number) =>
  ["project-milestone", projectId] as const;

export const projectDeliverablesQueryKey = (projectId: number) =>
  ["project-deliverables", projectId] as const;

export const projectConversationQueryKey = (projectId: number) =>
  ["project-conversation", projectId] as const;

export function useProjectDetail(projectId?: number) {
  return useQuery({
    queryKey: projectId ? projectDetailQueryKey(projectId) : ["project-detail"],
    queryFn: () => projectApi.getProject(projectId as number),
    enabled: Boolean(projectId),
  });
}

function getWorkspaceErrorMessage(error: ApiError, fallback: string) {
  return (
    error.response?.data?.messages ??
    error.response?.data?.message ??
    fallback
  );
}

export function useProjectMilestone(projectId?: number) {
  return useQuery({
    queryKey: projectId ? projectMilestoneQueryKey(projectId) : ["project-milestone"],
    queryFn: () => projectApi.getProjectMilestone(projectId as number),
    enabled: Boolean(projectId),
  });
}

export function useProjectDeliverables(projectId?: number) {
  return useQuery({
    queryKey: projectId
      ? projectDeliverablesQueryKey(projectId)
      : ["project-deliverables"],
    queryFn: () => projectApi.getProjectDeliverables(projectId as number),
    enabled: Boolean(projectId),
  });
}

export function useProjectConversation(projectId?: number) {
  return useQuery<ConversationResponse, ApiError>({
    queryKey: projectId
      ? projectConversationQueryKey(projectId)
      : ["project-conversation"],
    queryFn: () => conversationApi.getProjectConversation(projectId as number),
    enabled: Boolean(projectId),
  });
}

export function useSubmitProjectMilestone(projectId: number) {
  const queryClient = useQueryClient();

  return useMutation<ProjectMilestone, ApiError, File>({
    mutationFn: (file) => projectApi.submitProjectMilestone({ projectId, file }),
    onSuccess: async () => {
      toast.success("Đã gửi sản phẩm bàn giao");
      await invalidateWorkspaceQueries(queryClient, projectId);
    },
    onError: (error) => {
      toast.error(getWorkspaceErrorMessage(error, "Gửi sản phẩm bàn giao thất bại"));
    },
  });
}

export function useApproveProjectMilestone(projectId: number) {
  const queryClient = useQueryClient();

  return useMutation<ProjectMilestone, ApiError, void>({
    mutationFn: () => projectApi.approveProjectMilestone(projectId),
    onSuccess: async () => {
      toast.success("Đã phê duyệt cột mốc");
      await invalidateWorkspaceQueries(queryClient, projectId);
    },
    onError: (error) => {
      toast.error(getWorkspaceErrorMessage(error, "Phê duyệt cột mốc thất bại"));
    },
  });
}

export function useRequestProjectRevision(projectId: number) {
  const queryClient = useQueryClient();

  return useMutation<ProjectMilestone, ApiError, void>({
    mutationFn: () => projectApi.requestProjectRevision(projectId),
    onSuccess: async () => {
      toast.success("Đã yêu cầu chỉnh sửa");
      await invalidateWorkspaceQueries(queryClient, projectId);
    },
    onError: (error) => {
      toast.error(getWorkspaceErrorMessage(error, "Yêu cầu chỉnh sửa thất bại"));
    },
  });
}

export function useCreateProjectDispute(projectId: number) {
  const queryClient = useQueryClient();

  return useMutation<DisputeResponse, ApiError, CreateDisputeRequest>({
    mutationFn: (payload) => disputeApi.createProjectDispute(projectId, payload),
    onSuccess: async () => {
      toast.success("Đã gửi tranh chấp để quản trị viên xem xét");
      await invalidateWorkspaceQueries(queryClient, projectId);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminDisputesQueryKey }),
        queryClient.invalidateQueries({ queryKey: myDisputesQueryKey }),
      ]);
    },
    onError: (error) => {
      toast.error(getWorkspaceErrorMessage(error, "Tạo tranh chấp thất bại"));
    },
  });
}

async function invalidateWorkspaceQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  projectId: number,
) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: projectDetailQueryKey(projectId) }),
    queryClient.invalidateQueries({ queryKey: projectMilestoneQueryKey(projectId) }),
    queryClient.invalidateQueries({ queryKey: projectDeliverablesQueryKey(projectId) }),
    queryClient.invalidateQueries({ queryKey: myProjectsQueryKey }),
  ]);
}

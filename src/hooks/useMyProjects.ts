import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { projectApi } from "@/services/projectApi";
import type { ApiError } from "@/types/ApiError.type";
import type { ProjectCard } from "@/types/project.type";
import { toast } from "react-toastify";

export const myProjectsQueryKey = ["my-projects"] as const;

const getProjectRecentTime = (project: ProjectCard) => {
  const value =
    project.createAt ??
    project.startAt ??
    project.completedAt ??
    project.updateAt ??
    project.deadlineAt ??
    project.paymentDeadlineAt;
  const time = Date.parse(value ?? "");

  return Number.isFinite(time) ? time : 0;
};

const getProjectFallbackId = (project: ProjectCard) =>
  project.projectId ?? project.invitationId ?? 0;

const sortProjectsByRecent = (projects: ProjectCard[]) =>
  [...projects].sort((left, right) => {
    const timeDiff = getProjectRecentTime(right) - getProjectRecentTime(left);

    if (timeDiff !== 0) return timeDiff;

    return getProjectFallbackId(right) - getProjectFallbackId(left);
  });

export function useMyProjects(search: string, enabled = true) {
  return useQuery({
    queryKey: [...myProjectsQueryKey, search],
    queryFn: () => projectApi.getMyProjects(search),
    enabled,
    select: sortProjectsByRecent,
  });
}

function getProjectErrorMessage(error: ApiError, fallback: string) {
  return (
    error.response?.data?.messages ??
    error.response?.data?.message ??
    fallback
  );
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, number>({
    mutationFn: projectApi.deleteProject,
    onSuccess: async () => {
      toast.success("Project deleted successfully");
      await queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
    },
    onError: (error) => {
      toast.error(getProjectErrorMessage(error, "Failed to delete project"));
    },
  });
}

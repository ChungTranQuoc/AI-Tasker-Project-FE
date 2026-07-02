import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { projectApi } from "@/services/projectApi";
import type { ApiError } from "@/types/ApiError.type";
import { toast } from "react-toastify";

export const myProjectsQueryKey = ["my-projects"] as const;

export function useMyProjects(search: string, enabled = true) {
  return useQuery({
    queryKey: [...myProjectsQueryKey, search],
    queryFn: () => projectApi.getMyProjects(search),
    enabled,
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

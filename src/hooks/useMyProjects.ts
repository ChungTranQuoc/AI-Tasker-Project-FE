import { useQuery } from "@tanstack/react-query";

import { projectApi } from "@/services/projectApi";

export const myProjectsQueryKey = ["my-projects"] as const;

export function useMyProjects(search: string, enabled = true) {
  return useQuery({
    queryKey: [...myProjectsQueryKey, search],
    queryFn: () => projectApi.getMyProjects(search),
    enabled,
  });
}

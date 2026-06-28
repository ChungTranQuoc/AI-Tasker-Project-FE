import { useQuery } from "@tanstack/react-query";

import { projectApi } from "@/services/projectApi";

export const myProjectsQueryKey = ["my-projects"] as const;

export function useMyProjects(search: string) {
  return useQuery({
    queryKey: [...myProjectsQueryKey, search],
    queryFn: () => projectApi.getMyProjects(search),
  });
}

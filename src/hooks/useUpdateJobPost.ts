import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateJobPostApi } from "@/services/updateJobPostApi";
import type { CreateJobPostPayload } from "@/types/jobpost.type";

export function useUpdateJobPost(jobPostId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateJobPostPayload) =>
      updateJobPostApi.updateJobPost(jobPostId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-job-posts"] });
      queryClient.invalidateQueries({ queryKey: ["job-posts"] });
    },
  });
}

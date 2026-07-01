import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateJobPostStatusApi } from "@/services/updateJobPostStatusApi";

export function useUpdateJobPostStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateJobPostStatusApi.updateStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-job-posts"] });
      queryClient.invalidateQueries({ queryKey: ["job-posts"] });
    },
  });
}

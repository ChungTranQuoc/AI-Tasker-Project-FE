import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteJobPostApi } from "@/services/deleteJobPostApi";

export function useDeleteJobPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteJobPostApi.deleteJobPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-job-posts"] });
      queryClient.invalidateQueries({ queryKey: ["job-posts"] });
    },
  });
}

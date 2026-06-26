import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateAIServiceStatusApi } from "@/services/updateAIServiceStatusApi";

export function useUpdateAIServiceStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAIServiceStatusApi.updateStatus,
    onSuccess: (service) => {
      queryClient.invalidateQueries({ queryKey: ["my-ai-services"] });
      queryClient.invalidateQueries({ queryKey: ["ai-services"] });
      queryClient.invalidateQueries({
        queryKey: ["my-ai-service-detail", service.serviceId],
      });
    },
  });
}

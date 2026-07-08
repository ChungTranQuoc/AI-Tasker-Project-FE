import { useMutation, useQueryClient } from "@tanstack/react-query";
import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import {
  updateAIServiceApi,
  type UpdateAIServicePayload,
} from "@/services/updateAIServiceApi";

export const useUpdateAIService = (serviceId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateAIServicePayload) =>
      updateAIServiceApi.updateAIService(serviceId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-ai-services"] });
      queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all });
      queryClient.invalidateQueries({
        queryKey: ["my-ai-service-detail", serviceId],
      });
    },
  });
};

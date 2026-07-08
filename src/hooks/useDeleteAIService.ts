import { useMutation, useQueryClient } from "@tanstack/react-query";

import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { deleteAIServiceApi } from "@/services/deleteAIServiceApi";

export function useDeleteAIService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAIServiceApi.deleteAIService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-ai-services"] });
      queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all });
    },
  });
}

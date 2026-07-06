import { useQuery } from "@tanstack/react-query";

import { myAIServiceQueryKey } from "@/hooks/useAIServiceReview";
import { aiServiceApi } from "@/services/aiServiceApi";

export function useMyAIServices(enabled = true) {
  return useQuery({
    queryKey: myAIServiceQueryKey,
    queryFn: aiServiceApi.getMyAIServices,
    enabled,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

import { useQuery } from "@tanstack/react-query";

import { aiServiceApi } from "@/services/aiServiceApi";

export const myPurchasedAIServicesQueryKey = ["my-purchased-ai-services"] as const;

export const useMyPurchasedAIServices = (enabled = true) => {
  return useQuery({
    queryKey: myPurchasedAIServicesQueryKey,
    queryFn: aiServiceApi.getMyPurchasedAIServices,
    enabled,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
};

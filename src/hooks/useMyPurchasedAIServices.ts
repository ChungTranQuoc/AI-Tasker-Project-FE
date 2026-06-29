import { useQuery } from "@tanstack/react-query";

import { aiServiceApi } from "@/services/aiServiceApi";

export const myPurchasedAIServicesQueryKey = ["my-purchased-ai-services"] as const;

export const useMyPurchasedAIServices = () => {
  return useQuery({
    queryKey: myPurchasedAIServicesQueryKey,
    queryFn: aiServiceApi.getMyPurchasedAIServices,
  });
};

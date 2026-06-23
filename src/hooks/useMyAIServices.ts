import { useQuery } from "@tanstack/react-query";

import { aiServiceApi } from "@/services/aiServiceApi";

export function useMyAIServices() {
  return useQuery({
    queryKey: ["my-ai-services"],
    queryFn: aiServiceApi.getMyAIServices,
  });
}

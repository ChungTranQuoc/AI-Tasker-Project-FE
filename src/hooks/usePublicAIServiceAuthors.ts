import { useQuery } from "@tanstack/react-query";

import { aiServiceApi } from "@/services/aiServiceApi";

export const publicAIServiceAuthorsQueryKey = [
  "ai-services",
  "public-authors",
] as const;

export function usePublicAIServiceAuthors() {
  return useQuery({
    queryKey: publicAIServiceAuthorsQueryKey,
    queryFn: aiServiceApi.getPublicAIServices,
    staleTime: 60_000,
  });
}

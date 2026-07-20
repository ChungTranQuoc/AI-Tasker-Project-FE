import { useQuery } from "@tanstack/react-query";

import { expertPublicProfileApi } from "@/services/expertPublicProfileApi";

export const expertPublicProfileQueryKeys = {
  detail: (expertProfileId: number) =>
    ["expert-public-profile", expertProfileId] as const,
};

export function useExpertPublicProfile(expertProfileId: number) {
  return useQuery({
    queryKey: expertPublicProfileQueryKeys.detail(expertProfileId),
    queryFn: () => expertPublicProfileApi.getById(expertProfileId),
    enabled: expertProfileId > 0,
    retry: 1,
  });
}

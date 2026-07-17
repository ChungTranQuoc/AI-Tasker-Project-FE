import { useQuery } from "@tanstack/react-query";

import { disputeApi } from "@/services/disputeApi";
import type { ApiError } from "@/types/ApiError.type";
import type { DisputeResponse } from "@/types/dispute.type";

export const myDisputesQueryKey = ["my-disputes"] as const;
export const adminDisputesQueryKey = ["admin", "disputes"] as const;

export function useMyDisputes(enabled = true) {
  return useQuery<DisputeResponse[], ApiError>({
    queryKey: myDisputesQueryKey,
    queryFn: disputeApi.getMyDisputes,
    enabled,
  });
}

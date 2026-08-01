import { useQuery } from "@tanstack/react-query";

import { paymentApi } from "@/services/paymentApi";
import type { AdminTransactionsRequest } from "@/types/payment.type";

export const adminTransactionsQueryKeys = {
  list: (request: AdminTransactionsRequest) =>
    ["admin-transactions", request] as const,
};

export function useAdminTransactions(request: AdminTransactionsRequest) {
  return useQuery({
    queryKey: adminTransactionsQueryKeys.list(request),
    queryFn: () => paymentApi.getAdminTransactions(request),
  });
}

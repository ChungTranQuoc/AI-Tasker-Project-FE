import { useQuery } from "@tanstack/react-query";

import {
  invoiceApi,
  type InvoiceTypeFilter,
} from "@/services/invoiceApi";

export const myInvoicesQueryKey = ["invoices", "my"] as const;

export function useMyInvoices(type: InvoiceTypeFilter | "ALL" = "ALL") {
  return useQuery({
    queryKey: [...myInvoicesQueryKey, type],
    queryFn: () => invoiceApi.getMyInvoices(type),
  });
}

export function useMyInvoiceDetail(invoiceId?: number | null) {
  return useQuery({
    queryKey: [...myInvoicesQueryKey, "detail", invoiceId],
    queryFn: () => invoiceApi.getMyInvoiceDetail(invoiceId ?? 0),
    enabled: Boolean(invoiceId),
  });
}

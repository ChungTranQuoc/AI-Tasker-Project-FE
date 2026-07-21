import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { InvoiceResponse } from "@/types/payment.type";

export type InvoiceTypeFilter =
  | "PROJECT_COMPLETION"
  | "SERVICE_ORDER"
  | "DISPUTE_RESOLUTION";

export const invoiceApi = {
  getMyInvoices: async (
    type?: InvoiceTypeFilter | "ALL",
  ): Promise<InvoiceResponse[]> => {
    const response = await api.get<APIResponse<InvoiceResponse[]>>(
      "/invoices/my",
      {
        params: type && type !== "ALL" ? { type } : undefined,
      },
    );

    return response.data.result ?? [];
  },

  getMyInvoiceDetail: async (
    invoiceId: number,
  ): Promise<InvoiceResponse> => {
    const response = await api.get<APIResponse<InvoiceResponse>>(
      `/invoices/my/${invoiceId}`,
    );

    return response.data.result;
  },
};

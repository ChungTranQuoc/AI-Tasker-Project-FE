import type { InvoiceResponse } from "@/types/payment.type";

import InvoicePanel from "./InvoicePanel";

type InvoiceSummaryProps = {
  invoice: InvoiceResponse;
};

const InvoiceSummary = ({ invoice }: InvoiceSummaryProps) => (
  <InvoicePanel invoice={invoice} title="Đã phát hành hóa đơn" />
);

export default InvoiceSummary;

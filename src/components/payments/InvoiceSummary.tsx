import { ReceiptText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import type { InvoiceResponse } from "@/types/payment.type";

type InvoiceSummaryProps = {
  invoice: InvoiceResponse;
};

const InvoiceSummary = ({ invoice }: InvoiceSummaryProps) => {
  return (
    <Card className="border-emerald-200 bg-emerald-50/50 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <ReceiptText className="size-4" />
          Invoice issued
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Code</span>
          <span className="font-semibold">{invoice.invoiceCode}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Status</span>
          <Badge className="bg-emerald-600 text-white">
            {invoice.invoiceStatus}
          </Badge>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold">
            {formatWalletMoney(invoice.subtotalAmount, invoice.currency)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Platform fee</span>
          <span className="font-semibold">
            {formatWalletMoney(invoice.platformFee, invoice.currency)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 border-t pt-3">
          <span className="font-semibold">Total paid</span>
          <span className="font-bold">
            {formatWalletMoney(invoice.totalAmount, invoice.currency)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoiceSummary;

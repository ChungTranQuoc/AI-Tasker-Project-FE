import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SepayPaymentResponse } from "@/types/payment.type";
import { safeSubmitSepayCheckoutForm } from "@/utils/safeSubmitSepayCheckoutForm";

type SepayPaymentResponseCardProps = {
  payment: SepayPaymentResponse;
  title?: string;
};

const formatAmount = (amount?: number | null, currency = "VND") => {
  if (amount == null) return "N/A";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatDateTime = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

const SepayPaymentResponseCard = ({
  payment,
  title = "SePay payment response",
}: SepayPaymentResponseCardProps) => {
  const checkoutFields = payment.checkoutForm?.fields ?? {};
  const canSubmit = Boolean(payment.checkoutForm);
  const paymentMetaItems = [
    { label: "Payment ID", value: payment.paymentTransactionId },
    { label: "Payment code", value: payment.paymentCode },
    { label: "Sender ID", value: payment.senderId },
    { label: "Receiver ID", value: payment.receiverId },
    {
      label: "Amount",
      value: formatAmount(payment.amount, payment.currency ?? "VND"),
    },
    { label: "Method", value: payment.paymentMethod },
    { label: "Transaction", value: payment.transactionType },
    { label: "Reference", value: payment.paymentReferenceType },
    { label: "Reference ID", value: payment.referenceId },
    { label: "Provider", value: payment.providerName },
    { label: "Expired at", value: formatDateTime(payment.expiredAt) },
    { label: "Created at", value: formatDateTime(payment.createAt) },
  ];

  return (
    <Card className="border-primary/30 bg-card shadow-sm">
      <CardHeader className="border-b">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <CardTitle className="text-base">{title}</CardTitle>
          <Badge variant="outline">{payment.paymentStatus}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          {paymentMetaItems.map((item) => (
            <div key={item.label} className="rounded-lg border bg-muted/35 p-3">
              <p className="text-xs font-semibold uppercase text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 break-words font-semibold text-foreground">
                {item.value ?? "N/A"}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border bg-muted/30 p-3 text-sm">
          <p className="font-semibold text-foreground">Checkout form</p>
          <p className="mt-1 text-muted-foreground">
            {payment.checkoutForm?.method ?? "POST"}{" "}
            {payment.checkoutForm?.actionUrl ?? "No SePay form returned"}
          </p>

          {Object.keys(checkoutFields).length > 0 ? (
            <div className="mt-3 max-h-44 overflow-auto rounded-md bg-background p-3">
              {Object.entries(checkoutFields).map(([key, value]) => (
                <div key={key} className="grid gap-2 py-1 sm:grid-cols-[12rem_1fr]">
                  <span className="font-medium text-muted-foreground">
                    {key}
                  </span>
                  <span className="break-all text-foreground">
                    {String(value)}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <Button
          type="button"
          className="w-full rounded-md font-bold"
          disabled={!canSubmit}
          onClick={() => {
            if (payment.checkoutForm) {
              safeSubmitSepayCheckoutForm(payment.checkoutForm);
            }
          }}
        >
          <ExternalLink className="size-4" />
          Submit to SePay
        </Button>
      </CardContent>
    </Card>
  );
};

export default SepayPaymentResponseCard;

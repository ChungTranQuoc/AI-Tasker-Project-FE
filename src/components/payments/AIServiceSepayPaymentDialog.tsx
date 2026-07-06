import {
  Clock,
  Copy,
  ExternalLink,
  Landmark,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-toastify";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { SepayPurchasePaymentResponse } from "@/types/payment.type";
import { safeSubmitSepayCheckoutForm } from "@/utils/safeSubmitSepayCheckoutForm";

type AIServiceSepayPaymentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: SepayPurchasePaymentResponse | null;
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

const formatLabel = (value?: string | null) => {
  if (!value) return "N/A";

  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

const copyText = async (value?: string | number | null) => {
  if (value == null) return;

  await navigator.clipboard.writeText(String(value));
  toast.success("Copied to clipboard");
};

function PaymentInfoTile({
  label,
  value,
  highlight = false,
  copyable = false,
}: {
  label: string;
  value?: string | number | null;
  highlight?: boolean;
  copyable?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-background p-3",
        highlight && "border-primary/30 bg-primary/5",
      )}
    >
      <p className="text-xs font-bold uppercase text-muted-foreground">
        {label}
      </p>
      <div className="mt-1 flex min-h-6 items-center gap-2">
        <p
          className={cn(
            "min-w-0 flex-1 break-words text-sm font-bold text-foreground",
            highlight && "text-primary",
          )}
        >
          {value ?? "N/A"}
        </p>
        {copyable && value != null ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-7 shrink-0 rounded-md"
            onClick={() => void copyText(value)}
          >
            <Copy className="size-3.5" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function AIServiceSepayPaymentDialog({
  open,
  onOpenChange,
  payment,
}: AIServiceSepayPaymentDialogProps) {
  if (!payment) return null;

  const checkoutFields = payment.checkoutForm?.fields ?? {};
  const canSubmit = Boolean(payment.checkoutForm);
  const amount = formatAmount(payment.amount, payment.currency ?? "VND");
  const paymentMetaItems = [
    { label: "Payment ID", value: payment.paymentTransactionId },
    { label: "Payment code", value: payment.paymentCode, copyable: true },
    { label: "Sender ID", value: payment.senderId },
    { label: "Receiver ID", value: payment.receiverId },
    {
      label: "Transaction",
      value: formatLabel(payment.transactionType),
    },
    {
      label: "Reference",
      value: formatLabel(payment.paymentReferenceType),
    },
    { label: "Reference ID", value: payment.referenceId },
    { label: "Provider", value: payment.providerName },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto p-0 sm:max-w-2xl">
        <DialogHeader className="border-b px-6 py-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <ReceiptText className="size-5 text-primary" />
                AI service SePay payment
              </DialogTitle>
              <DialogDescription className="mt-1">
                Review this pending SePay transaction before continuing to the
                checkout page.
              </DialogDescription>
            </div>
            <Badge variant="outline" className="rounded-md px-3 py-1">
              {payment.paymentStatus}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-5 px-6 py-5">
          <div className="overflow-hidden rounded-lg border border-primary/25 bg-card shadow-sm">
            <div className="flex flex-col gap-4 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Landmark className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    SePay bank transfer
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Payment method: {formatLabel(payment.paymentMethod)}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-background px-4 py-3 text-left shadow-sm sm:text-right">
                <p className="text-xs font-bold uppercase text-muted-foreground">
                  Amount due
                </p>
                <p className="mt-1 text-2xl font-extrabold text-primary">
                  {amount}
                </p>
              </div>
            </div>

            <div className="grid gap-3 p-4 sm:grid-cols-2">
              <PaymentInfoTile
                label="Created at"
                value={formatDateTime(payment.createAt)}
              />
              <PaymentInfoTile
                label="Expired at"
                value={formatDateTime(payment.expiredAt)}
                highlight
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {paymentMetaItems.map((item) => (
              <PaymentInfoTile
                key={item.label}
                label={item.label}
                value={item.value}
                copyable={item.copyable}
              />
            ))}
          </div>

          <div className="rounded-lg border bg-muted/20 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-bold text-foreground">
                  Checkout form ready
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Continue to SePay to complete the bank transfer. Your payment
                  code is recorded with this transaction.
                </p>
              </div>
            </div>

            <Separator className="my-4" />

            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground">
                <span>Technical checkout details</span>
                <span className="text-xs text-muted-foreground group-open:hidden">
                  Show
                </span>
                <span className="hidden text-xs text-muted-foreground group-open:inline">
                  Hide
                </span>
              </summary>

              <div className="mt-3 rounded-md bg-background p-3 text-sm">
                <div className="grid gap-2 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <span className="font-semibold text-muted-foreground">
                    Method
                  </span>
                  <span className="break-all text-foreground">
                    {payment.checkoutForm?.method ?? "POST"}
                  </span>
                  <span className="font-semibold text-muted-foreground">
                    Action URL
                  </span>
                  <span className="break-all text-foreground">
                    {payment.checkoutForm?.actionUrl ??
                      "No SePay form returned"}
                  </span>
                </div>

                {Object.keys(checkoutFields).length > 0 ? (
                  <div className="mt-3 max-h-44 overflow-auto border-t pt-3">
                    {Object.entries(checkoutFields).map(([key, value]) => (
                      <div
                        key={key}
                        className="grid gap-2 py-1 sm:grid-cols-[9rem_minmax(0,1fr)]"
                      >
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
            </details>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Clock className="size-4 shrink-0" />
            Please complete the SePay checkout before the payment expires.
          </div>
        </div>

        <DialogFooter className="gap-2 border-t bg-muted/30 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            className="rounded-md font-bold"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
          <Button
            type="button"
            className="rounded-md font-bold"
            disabled={!canSubmit}
            onClick={() => {
              if (payment.checkoutForm) {
                safeSubmitSepayCheckoutForm(payment.checkoutForm);
              }
            }}
          >
            <ExternalLink className="size-4" />
            Continue to SePay
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AIServiceSepayPaymentDialog;

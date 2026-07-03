import { Landmark, WalletCards } from "lucide-react";
import type React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { PaymentMethod } from "@/types/payment.type";

type PaymentMethodDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  amount?: number | null;
  currency?: string | null;
  walletDisabledReason?: string;
  sepayDisabledReason?: string;
  isSubmitting?: boolean;
  onConfirm: (method: PaymentMethod) => void;
};

function formatPaymentAmount(amount?: number | null, currency = "VND") {
  if (amount == null) return "N/A";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function PaymentMethodDialog({
  open,
  onOpenChange,
  title = "Choose payment method",
  description = "Select how you want to complete this payment.",
  amount,
  currency,
  walletDisabledReason,
  sepayDisabledReason,
  isSubmitting = false,
  onConfirm,
}: PaymentMethodDialogProps) {
  const displayAmount = formatPaymentAmount(amount, currency ?? "VND");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="mx-6 mt-5 rounded-lg border bg-muted/40 p-4 text-sm">
          <p className="text-muted-foreground">Amount</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {displayAmount}
          </p>
        </div>

        <div className="grid gap-3 px-6 py-5">
          <PaymentMethodOption
            icon={<WalletCards className="size-5" />}
            title="System wallet"
            description="Use your platform wallet balance."
            disabled={Boolean(walletDisabledReason) || isSubmitting}
            disabledReason={walletDisabledReason}
            onClick={() => onConfirm("WALLET")}
          />

          <PaymentMethodOption
            icon={<Landmark className="size-5" />}
            title="SePay bank transfer"
            description="Pay directly from your bank through SePay."
            disabled={Boolean(sepayDisabledReason) || isSubmitting}
            disabledReason={sepayDisabledReason}
            onClick={() => onConfirm("SEPAY")}
          />
        </div>

        <DialogFooter className="border-t bg-muted/30 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            className="rounded-md font-bold"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

type PaymentMethodOptionProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  disabled: boolean;
  disabledReason?: string;
  onClick: () => void;
};

function PaymentMethodOption({
  icon,
  title,
  description,
  disabled,
  disabledReason,
  onClick,
}: PaymentMethodOptionProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border bg-background p-4 text-left transition-colors hover:border-primary/30 hover:bg-muted/50",
        disabled && "cursor-not-allowed opacity-60 hover:bg-background",
      )}
    >
      <span className="mt-0.5 text-primary">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-foreground">{title}</span>
        <span className="mt-1 block text-sm text-muted-foreground">
          {description}
        </span>
        {disabledReason ? (
          <span className="mt-2 block text-xs text-destructive">
            {disabledReason}
          </span>
        ) : null}
      </span>
    </button>
  );
}

export default PaymentMethodDialog;

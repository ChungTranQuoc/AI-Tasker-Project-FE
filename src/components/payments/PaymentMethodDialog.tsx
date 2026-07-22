import {
  Landmark,
  ReceiptText,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import type React from "react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
  paymentSubject?: string | null;
  paymentDescription?: string | null;
  referenceLabel?: string;
  referenceValue?: string | number | null;
  walletDisabledReason?: string;
  sepayDisabledReason?: string;
  isSubmitting?: boolean;
  onConfirm: (method: PaymentMethod) => void;
};

function formatPaymentAmount(amount?: number | null, currency = "VND") {
  if (amount == null) return null;

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function PaymentMethodDialog({
  open,
  onOpenChange,
  title = "Hóa đơn thanh toán",
  description = "Kiểm tra khoản thanh toán này trước khi gửi.",
  amount,
  currency,
  paymentSubject,
  paymentDescription,
  referenceLabel = "Tham chiếu",
  referenceValue,
  walletDisabledReason,
  sepayDisabledReason,
  isSubmitting = false,
  onConfirm,
}: PaymentMethodDialogProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null,
  );
  const displayAmount = formatPaymentAmount(amount, currency ?? "VND");

  const summaryRows = useMemo(
    () =>
      [
        { label: "Số tiền", value: displayAmount },
        { label: "Tổng cần thanh toán", value: displayAmount, strong: true },
      ].filter((row) => Boolean(row.value)),
    [displayAmount],
  );

  const selectedDisabledReason =
    selectedMethod === "WALLET" ? walletDisabledReason : sepayDisabledReason;

  const handleSubmit = () => {
    if (!selectedMethod || selectedDisabledReason) return;
    onConfirm(selectedMethod);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSelectedMethod(null);
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="grid max-h-[calc(100dvh-2rem)] !w-[min(720px,calc(100vw-2rem))] !max-w-none grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden overflow-x-hidden p-0">
        <DialogHeader className="min-w-0 border-b px-6 py-5">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <ReceiptText className="size-5 text-primary" />
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="min-h-0 min-w-0 space-y-5 overflow-y-auto overflow-x-hidden px-6 py-5">
          <section className="min-w-0 rounded-lg border bg-card">
            <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                {paymentSubject ? (
                  <h3 className="break-words text-base font-bold text-foreground">
                    {paymentSubject}
                  </h3>
                ) : null}
                {paymentDescription ? (
                  <p className="mt-1 break-words text-sm text-muted-foreground">
                    {paymentDescription}
                  </p>
                ) : null}
                {referenceValue != null && referenceValue !== "" ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {referenceLabel}:{" "}
                    <span className="font-semibold text-foreground">
                      {referenceValue}
                    </span>
                  </p>
                ) : null}
              </div>
              {displayAmount ? (
                <div className="shrink-0 text-left sm:text-right">
                  <p className="text-xs font-bold uppercase text-muted-foreground">
                    Cần thanh toán
                  </p>
                  <p className="mt-1 whitespace-nowrap text-xl font-extrabold text-primary">
                    {displayAmount}
                  </p>
                </div>
              ) : null}
            </div>

            {summaryRows.length ? (
              <div className="space-y-1 bg-muted/25 p-4">
                {summaryRows.map((row) => (
                  <div
                    key={row.label}
                    className={cn(
                      "flex items-center justify-between gap-4 py-1 text-sm",
                      row.strong && "border-t pt-3 text-base",
                    )}
                  >
                    <span
                      className={cn(
                        row.strong
                          ? "font-extrabold text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {row.label}
                    </span>
                    <span
                      className={cn(
                        "text-right font-bold",
                        row.strong && "text-primary",
                      )}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" />
              Chọn phương thức rồi gửi. Hệ thống chỉ tạo hóa đơn chính thức sau khi thanh toán thành công.
            </div>

            <PaymentMethodOption
              icon={<WalletCards className="size-5" />}
              title="Ví hệ thống"
              description="Sử dụng số dư ví trên nền tảng."
              selected={selectedMethod === "WALLET"}
              disabled={Boolean(walletDisabledReason) || isSubmitting}
              disabledReason={walletDisabledReason}
              onClick={() => setSelectedMethod("WALLET")}
            />

            <PaymentMethodOption
              icon={<Landmark className="size-5" />}
              title="Chuyển khoản ngân hàng qua SePay"
              description="Thanh toán từ ngân hàng của bạn qua SePay."
              selected={selectedMethod === "SEPAY"}
              disabled={Boolean(sepayDisabledReason) || isSubmitting}
              disabledReason={sepayDisabledReason}
              onClick={() => setSelectedMethod("SEPAY")}
            />
          </section>
        </div>

        <div className="min-w-0 overflow-x-hidden border-t bg-muted/30 px-6 py-4">
          <div className="flex min-w-0 flex-col-reverse gap-2 sm:flex-row sm:justify-between">
          <Button
            type="button"
            variant="outline"
            className="rounded-md font-bold"
            onClick={() => handleOpenChange(false)}
          >
            Hủy
          </Button>
          <Button
            type="button"
            className="rounded-md font-bold"
            disabled={!selectedMethod || Boolean(selectedDisabledReason) || isSubmitting}
            onClick={handleSubmit}
          >
            {isSubmitting
              ? "Đang gửi..."
              : selectedMethod === "SEPAY"
                ? "Tạo thanh toán SePay"
                : "Thanh toán bằng ví"}
          </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

type PaymentMethodOptionProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  selected: boolean;
  disabled: boolean;
  disabledReason?: string;
  onClick: () => void;
};

function PaymentMethodOption({
  icon,
  title,
  description,
  selected,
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
        selected && "border-primary bg-primary/5",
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

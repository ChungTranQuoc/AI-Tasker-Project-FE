import { ArrowRight, Clock, Copy, Landmark, ReceiptText } from "lucide-react";
import { toast } from "react-toastify";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { formatStatusLabel } from "@/lib/statusLabel";
import { cn } from "@/lib/utils";
import type { SepayPaymentResponse } from "@/types/payment.type";
import { safeSubmitSepayCheckoutForm } from "@/utils/safeSubmitSepayCheckoutForm";

type SepayPaymentResponseCardProps = {
  payment: SepayPaymentResponse;
  title?: string;
  itemTitle?: string | null;
  itemDescription?: string | null;
};

const formatDateTime = (value?: string | null) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
};

const getStatusClassName = (status?: string | null) => {
  const normalized = status?.toUpperCase();

  if (normalized === "SUCCESS" || normalized === "PAID") {
    return "border-emerald-200 bg-emerald-100 text-emerald-700";
  }

  if (normalized === "PENDING") {
    return "border-amber-200 bg-amber-100 text-amber-700";
  }

  if (normalized === "FAILED" || normalized === "EXPIRED") {
    return "border-red-200 bg-red-100 text-red-700";
  }

  return "border-border bg-muted text-muted-foreground";
};

const displayLabels: Record<string, string> = {
  EXPIRED: "Đã hết hạn",
  FAILED: "Thất bại",
  PAID: "Đã thanh toán",
  PENDING: "Đang chờ",
  SEPAY: "SePay",
  SUCCESS: "Thành công",
  WALLET: "Ví",
};

const formatLabel = (value?: string | null) =>
  value ? displayLabels[value] ?? value.replaceAll("_", " ") : null;

const copyPaymentCode = async (paymentCode: string) => {
  try {
    await navigator.clipboard.writeText(paymentCode);
    toast.success("Đã sao chép mã thanh toán");
  } catch {
    toast.error("Không thể sao chép mã thanh toán");
  }
};

const SepayPaymentResponseCard = ({
  payment,
  title = "Hóa đơn thanh toán SePay",
  itemTitle,
  itemDescription,
}: SepayPaymentResponseCardProps) => {
  const currency = payment.currency ?? "VND";
  const amount = formatWalletMoney(payment.amount, currency);
  const expiredAt = formatDateTime(payment.expiredAt);
  const createdAt = formatDateTime(payment.createAt);
  const referenceText =
    payment.referenceId != null
      ? `${formatLabel(payment.paymentReferenceType) ?? "Tham chiếu"} #${
          payment.referenceId
        }`
      : null;
  const metaItems = [
    {
      label: "Phương thức thanh toán",
      value: formatLabel(payment.paymentMethod),
      icon: Landmark,
    },
    { label: "Nhà cung cấp", value: payment.providerName, icon: Landmark },
    {
      label: "Loại giao dịch",
      value: formatLabel(payment.transactionType),
      icon: ReceiptText,
    },
    { label: "Tạo lúc", value: createdAt, icon: Clock },
  ].filter((item) => Boolean(item.value));
  const canSubmit = Boolean(payment.checkoutForm);

  return (
    <Card className="overflow-hidden border-primary/20 bg-card shadow-sm">
      <CardHeader className="border-b bg-background">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <CardTitle className="text-xl">{title}</CardTitle>
            {referenceText ? (
              <p className="mt-2 text-sm text-muted-foreground">
                {referenceText}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {expiredAt ? (
              <span className="flex items-center gap-1 text-xs font-semibold text-destructive">
                <Clock className="size-3.5" />
                Hết hạn lúc: {expiredAt}
              </span>
            ) : null}
            {payment.paymentStatus ? (
              <Badge
                className={cn(
                  "border uppercase",
                  getStatusClassName(payment.paymentStatus),
                )}
              >
                {formatStatusLabel(payment.paymentStatus)}
              </Badge>
            ) : null}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 p-5">
        <section className="space-y-1">
          {itemTitle ? (
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-foreground">
                  {itemTitle}
                </h3>
                {itemDescription ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {itemDescription}
                  </p>
                ) : null}
              </div>
              <p className="shrink-0 text-right font-extrabold text-primary">
                {amount}
              </p>
            </div>
          ) : null}

          <div className="rounded-lg bg-muted/40 p-4">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="font-semibold text-foreground">Số tiền</span>
              <span className="text-right font-bold">{amount}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 border-t pt-3">
              <span className="font-extrabold text-foreground">Tổng cần thanh toán</span>
              <span className="text-right text-xl font-extrabold text-primary">
                {amount}
              </span>
            </div>
          </div>
        </section>

        {metaItems.length ? (
          <section className="grid gap-3 sm:grid-cols-2">
            {metaItems.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="rounded-md border p-3">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
                    <Icon className="size-3.5" />
                    {item.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </section>
        ) : null}

        {payment.paymentCode ? (
          <section className="rounded-lg border border-primary/20 bg-primary/5 p-4">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Mã thanh toán
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="break-all font-mono text-lg font-extrabold tracking-widest text-foreground">
                {payment.paymentCode}
              </p>
              <Button
                type="button"
                variant="outline"
                className="shrink-0 rounded-md font-bold"
                onClick={() => copyPaymentCode(payment.paymentCode ?? "")}
              >
                <Copy className="size-4" />
                Sao chép
              </Button>
            </div>
            <p className="mt-3 text-xs italic text-muted-foreground">
              Dùng chính xác mã này trong nội dung chuyển khoản.
            </p>
          </section>
        ) : null}

        {canSubmit ? (
          <Button
            type="button"
            className="h-12 w-full rounded-md font-bold"
            onClick={() => {
              if (payment.checkoutForm) {
                safeSubmitSepayCheckoutForm(payment.checkoutForm);
              }
            }}
          >
            Tiếp tục đến SePay
            <ArrowRight className="size-4" />
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default SepayPaymentResponseCard;

import { CalendarCheck2, CreditCard, FileText, ReceiptText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { formatStatusLabel } from "@/lib/statusLabel";
import { cn } from "@/lib/utils";
import type { InvoiceResponse } from "@/types/payment.type";

type InvoicePanelProps = {
  className?: string;
  invoice: InvoiceResponse;
  title?: string;
};

const formatInvoiceDate = (value?: string | null) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const formatInvoiceToken = (value?: string | null) => {
  if (!value) return null;

  const displayLabels: Record<string, string> = {
    DISPUTE_RESOLUTION: "Xử lý tranh chấp",
    EXPIRED: "Đã hết hạn",
    FAILED: "Thất bại",
    PAID: "Đã thanh toán",
    PENDING: "Đang chờ",
    SEPAY: "SePay",
    SERVICE_ORDER: "Đơn dịch vụ",
    SUCCESS: "Thành công",
    WALLET: "Ví",
  };

  if (displayLabels[value]) return displayLabels[value];

  return value
    .split("_")
    .filter(Boolean)
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
    .join(" ");
};

const getStatusClassName = (status?: string | null) => {
  const normalized = status?.toUpperCase();

  if (normalized === "PAID" || normalized === "SUCCESS") {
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

const InvoiceMeta = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof ReceiptText;
  label: string;
  value?: string | number | null;
}) => {
  if (value == null || value === "") return null;

  return (
    <div className="min-w-0 rounded-md border border-border bg-background p-3">
      <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-bold text-foreground">
        {value}
      </p>
    </div>
  );
};

const InvoiceAmountRow = ({
  label,
  value,
  currency,
  hideWhenZero = false,
  strong = false,
}: {
  currency: string;
  hideWhenZero?: boolean;
  label: string;
  strong?: boolean;
  value?: number | null;
}) => {
  if (value == null) return null;
  if (hideWhenZero && Number(value) === 0) return null;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 py-2.5 text-sm",
        strong && "mt-1 border-t border-border pt-4 text-base",
      )}
    >
      <span className={cn(strong ? "font-extrabold" : "text-muted-foreground")}>
        {label}
      </span>
      <span className={cn("text-right font-bold", strong && "text-primary")}>
        {formatWalletMoney(value, currency)}
      </span>
    </div>
  );
};

const InvoicePanel = ({ className, invoice, title = "Hóa đơn" }: InvoicePanelProps) => {
  const code = invoice.invoiceCode || `#${invoice.invoiceId}`;
  const paidAt = formatInvoiceDate(invoice.paidAt);
  const issuedAt = formatInvoiceDate(invoice.createdAt ?? invoice.createAt);
  const currency = invoice.currency || "VND";
  const totalAmount = formatWalletMoney(invoice.totalAmount, currency);
  const invoiceType = formatInvoiceToken(invoice.invoiceType) ?? invoice.invoiceType;
  const isDisputeInvoice = invoice.invoiceType === "DISPUTE_RESOLUTION";
  const paymentMethod =
    formatInvoiceToken(invoice.paymentMethod) ?? invoice.paymentMethod;
  const invoiceStatus = formatStatusLabel(invoice.invoiceStatus);
  const amountRows = [
    {
      label: isDisputeInvoice ? "Chuyên gia đã nhận" : "Tạm tính",
      value: invoice.subtotalAmount,
      hideWhenZero: true,
    },
    {
      label: "Phí nền tảng",
      value: invoice.platformFee,
      hideWhenZero: true,
    },
    {
      label: "Thuế",
      value: invoice.taxAmount,
      hideWhenZero: true,
    },
    {
      label: isDisputeInvoice ? "Hoàn tiền cho khách hàng" : "Giảm giá",
      value: invoice.discountAmount,
      hideWhenZero: true,
    },
  ].filter(
    (row) =>
      row.value != null && (!row.hideWhenZero || Number(row.value) !== 0),
  );

  return (
    <section
      className={cn(
        "overflow-hidden rounded-md border border-border bg-card shadow-sm",
        className,
      )}
    >
      <div className="border-b border-border bg-primary/5 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <ReceiptText className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                {title}
              </p>
              <h3 className="mt-1 break-words text-2xl font-extrabold text-foreground">
                {code}
              </h3>
              {invoice.description ? (
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {invoice.description}
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3 lg:justify-end">
            {invoice.invoiceStatus && (
              <Badge className={cn("border", getStatusClassName(invoice.invoiceStatus))}>
                {invoiceStatus}
              </Badge>
            )}
            <div className="rounded-md border border-border bg-background px-4 py-2 text-left lg:text-right">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                {isDisputeInvoice ? "Số tiền đã giải ngân" : "Tổng đã thanh toán"}
              </p>
              <p className="mt-1 whitespace-nowrap text-xl font-extrabold text-primary">
                {totalAmount}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid gap-3 sm:grid-cols-2">
          <InvoiceMeta icon={FileText} label="Loại" value={invoiceType} />
          <InvoiceMeta icon={CreditCard} label="Phương thức" value={paymentMethod} />
          <InvoiceMeta icon={CalendarCheck2} label="Thanh toán lúc" value={paidAt} />
          <InvoiceMeta icon={CalendarCheck2} label="Phát hành lúc" value={issuedAt} />
        </div>

        <div className="rounded-md border border-border bg-background p-4">
          <p className="mb-2 text-sm font-bold text-foreground">
            Chi tiết số tiền
          </p>
          {amountRows.map((row) => (
            <InvoiceAmountRow
              key={row.label}
              label={row.label}
              value={row.value}
              currency={currency}
              hideWhenZero={row.hideWhenZero}
            />
          ))}
          <InvoiceAmountRow
            label={isDisputeInvoice ? "Số tiền đã giải ngân" : "Tổng đã thanh toán"}
            value={invoice.totalAmount}
            currency={currency}
            strong
          />
        </div>
      </div>
    </section>
  );
};

export default InvoicePanel;

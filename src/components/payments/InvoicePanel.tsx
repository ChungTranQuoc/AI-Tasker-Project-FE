import { CalendarCheck2, CreditCard, FileText, ReceiptText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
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

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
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
      <p className="mt-1 truncate text-sm font-extrabold text-foreground">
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
        "flex items-center justify-between gap-4 py-2 text-sm",
        strong && "border-t border-border pt-3 text-base",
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

const InvoicePanel = ({ className, invoice, title = "Invoice" }: InvoicePanelProps) => {
  const code = invoice.invoiceCode || `#${invoice.invoiceId}`;
  const paidAt = formatInvoiceDate(invoice.paidAt);
  const issuedAt = formatInvoiceDate(invoice.createdAt ?? invoice.createAt);
  const currency = invoice.currency || "VND";
  const totalAmount = formatWalletMoney(invoice.totalAmount, currency);
  const amountRows = [
    {
      label: "Subtotal",
      value: invoice.subtotalAmount,
      hideWhenZero: true,
    },
    {
      label: "Platform fee",
      value: invoice.platformFee,
      hideWhenZero: true,
    },
    {
      label: "Tax",
      value: invoice.taxAmount,
      hideWhenZero: true,
    },
    {
      label: "Discount",
      value: invoice.discountAmount,
      hideWhenZero: true,
    },
  ].filter(
    (row) =>
      row.value != null && (!row.hideWhenZero || Number(row.value) !== 0),
  );

  return (
    <section className={cn("overflow-hidden rounded-lg border border-border bg-card shadow-sm", className)}>
      <div className="border-b border-border bg-muted/35 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
              <ReceiptText className="size-3.5" />
              {title}
            </p>
            <h3 className="mt-2 truncate text-xl font-extrabold text-foreground">
              {code}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="rounded-md bg-background px-4 py-2 text-right">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Total
              </p>
              <p className="mt-1 whitespace-nowrap text-lg font-extrabold text-primary">
                {totalAmount}
              </p>
            </div>
            {invoice.invoiceStatus && (
              <Badge className={cn("border", getStatusClassName(invoice.invoiceStatus))}>
                {invoice.invoiceStatus}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <InvoiceMeta icon={FileText} label="Type" value={invoice.invoiceType} />
          <InvoiceMeta icon={CreditCard} label="Method" value={invoice.paymentMethod} />
          <InvoiceMeta icon={CalendarCheck2} label="Paid at" value={paidAt} />
          <InvoiceMeta icon={CalendarCheck2} label="Issued at" value={issuedAt} />
        </div>

        {invoice.description && (
          <div className="rounded-md border border-border bg-background p-3">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Description
            </p>
            <p className="mt-1 text-sm leading-6 text-foreground">
              {invoice.description}
            </p>
          </div>
        )}

        <div className="rounded-md border border-border bg-background p-4">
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
            label="Total paid"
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

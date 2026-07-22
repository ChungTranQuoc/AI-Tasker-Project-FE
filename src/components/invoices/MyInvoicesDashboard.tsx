import { useState } from "react";
import { CalendarCheck2, FileText, RefreshCcw, ReceiptText } from "lucide-react";

import InvoiceDialog from "@/components/payments/InvoiceDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { useMyInvoiceDetail, useMyInvoices } from "@/hooks/useInvoices";
import { cn } from "@/lib/utils";
import type { InvoiceTypeFilter } from "@/services/invoiceApi";
import type { InvoiceResponse } from "@/types/payment.type";

type InvoiceFilter = InvoiceTypeFilter | "ALL";

const filters: Array<{ label: string; value: InvoiceFilter }> = [
  { label: "Tất cả", value: "ALL" },
  { label: "Dự án", value: "PROJECT_COMPLETION" },
  { label: "Dịch vụ AI", value: "SERVICE_ORDER" },
  { label: "Tranh chấp", value: "DISPUTE_RESOLUTION" },
];

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const getInvoiceIssuedAt = (invoice: InvoiceResponse) =>
  invoice.createdAt ?? invoice.createAt ?? null;

function MyInvoicesDashboard() {
  const [filter, setFilter] = useState<InvoiceFilter>("ALL");
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<number | null>(
    null,
  );

  const invoicesQuery = useMyInvoices(filter);
  const invoiceDetailQuery = useMyInvoiceDetail(selectedInvoiceId);
  const invoices = invoicesQuery.data ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold uppercase text-primary">
            <ReceiptText className="size-4" />
            Hóa đơn và thanh toán
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Hóa đơn</h1>
          <p className="mt-1 text-muted-foreground">
            Xem hóa đơn đã phát hành cho dự án hoàn thành và dịch vụ AI đã mua.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={invoicesQuery.isFetching}
          onClick={() => void invoicesQuery.refetch()}
        >
          <RefreshCcw
            className={cn("size-4", invoicesQuery.isFetching && "animate-spin")}
          />
          Làm mới
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <Button
            key={item.value}
            type="button"
            variant={filter === item.value ? "default" : "outline"}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Hóa đơn</th>
                  <th className="px-4 py-4">Loại</th>
                  <th className="px-4 py-4">Số tiền</th>
                  <th className="px-4 py-4">Đã thanh toán</th>
                  <th className="px-4 py-4">Đã phát hành</th>
                  <th className="px-4 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {invoicesQuery.isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Đang tải hóa đơn...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!invoicesQuery.isLoading && invoices.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16">
                      <div className="flex flex-col items-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <FileText className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">Chưa có hóa đơn</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Dịch vụ đã thanh toán và dự án đã hoàn thành sẽ tạo hóa đơn tại đây.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : null}

                {invoices.map((invoice) => (
                  <tr
                    key={invoice.invoiceId}
                    className="border-t transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-5">
                      <div className="font-semibold text-foreground">
                        {invoice.invoiceCode || `#${invoice.invoiceId}`}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Thanh toán #{invoice.paymentTransactionId ?? "Không có"}
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <Badge variant="outline">{invoice.invoiceType}</Badge>
                    </td>
                    <td className="px-4 py-5 font-semibold text-primary">
                      {formatWalletMoney(invoice.totalAmount, invoice.currency)}
                    </td>
                    <td className="px-4 py-5 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CalendarCheck2 className="size-4" />
                        {formatDate(invoice.paidAt)}
                      </div>
                    </td>
                    <td className="px-4 py-5 text-muted-foreground">
                      {formatDate(getInvoiceIssuedAt(invoice))}
                    </td>
                    <td className="px-4 py-5 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setSelectedInvoiceId(invoice.invoiceId)}
                      >
                        Xem chi tiết
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <InvoiceDialog
        invoice={invoiceDetailQuery.data ?? null}
        isLoading={invoiceDetailQuery.isLoading || invoiceDetailQuery.isFetching}
        open={Boolean(selectedInvoiceId)}
        onOpenChange={(open) => {
          if (!open) setSelectedInvoiceId(null);
        }}
        title="Chi tiết hóa đơn"
      />
    </section>
  );
}

export default MyInvoicesDashboard;

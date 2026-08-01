import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCcw,
  ReceiptText,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminTransactions } from "@/hooks/useAdminTransactions";
import { formatStatusLabel } from "@/lib/statusLabel";
import {
  formatPaymentMethodLabel,
  formatTransactionTypeLabel,
  transactionTypeOptions,
} from "@/lib/transactionLabel";
import type {
  AdminTransactionsRequest,
  PaymentStatus,
  PaymentTransactionResponse,
} from "@/types/payment.type";
import { formatWalletMoney } from "@/components/wallet/walletFormat";

const PAGE_SIZE = 15;

const statusOptions: Array<{ value: PaymentStatus; label: string }> = [
  { value: "SUCCESS", label: "Thành công" },
  { value: "PENDING", label: "Đang chờ" },
  { value: "FAILED", label: "Thất bại" },
  { value: "EXPIRED", label: "Đã hết hạn" },
];

function formatTransactionDate(value?: string | null) {
  if (!value) return "Chưa có thời gian";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Chưa có thời gian";

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

function getStatusClassName(status?: string | null) {
  switch (status) {
    case "SUCCESS":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "FAILED":
    case "EXPIRED":
      return "border-red-200 bg-red-50 text-red-700";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
}

function getTransactionAmount(transaction: PaymentTransactionResponse) {
  if (transaction.transactionType === "PLATFORM_FEE") {
    return transaction.receiveAmount ?? transaction.amount ?? 0;
  }

  return transaction.amount ?? 0;
}

function AdminTransactionHistory() {
  const [page, setPage] = useState(0);
  const [status, setStatus] = useState<PaymentStatus | "ALL">("ALL");
  const [transactionType, setTransactionType] = useState("ALL");
  const request = useMemo<AdminTransactionsRequest>(
    () => ({
      page,
      size: PAGE_SIZE,
      status: status === "ALL" ? undefined : status,
      transactionType:
        transactionType === "ALL" ? undefined : transactionType,
    }),
    [page, status, transactionType],
  );
  const transactionsQuery = useAdminTransactions(request);
  const transactions = transactionsQuery.data?.content ?? [];
  const meta = transactionsQuery.data?.metaData;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <ReceiptText className="size-5" />
            </div>
            <h1 className="text-3xl font-bold">Lịch sử giao dịch</h1>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Theo dõi các giao dịch tài chính đã phát sinh trên toàn hệ thống.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={transactionsQuery.isFetching}
          onClick={() => void transactionsQuery.refetch()}
        >
          <RefreshCcw
            className={
              transactionsQuery.isFetching ? "size-4 animate-spin" : "size-4"
            }
          />
          Làm mới
        </Button>
      </div>

      <div className="flex flex-col gap-3 border-y py-4 sm:flex-row">
        <Select
          value={status}
          onValueChange={(value) => {
            setPage(0);
            setStatus(value as PaymentStatus | "ALL");
          }}
        >
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={transactionType}
          onValueChange={(value) => {
            setPage(0);
            setTransactionType(value);
          }}
        >
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Loại giao dịch" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tất cả loại giao dịch</SelectItem>
            {transactionTypeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        {transactionsQuery.isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-12 w-full" />
            ))}
          </div>
        ) : transactionsQuery.isError ? (
          <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
            <p className="text-sm text-muted-foreground">
              Không thể tải lịch sử giao dịch.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => void transactionsQuery.refetch()}
            >
              Thử lại
            </Button>
          </div>
        ) : transactions.length === 0 ? (
          <p className="px-5 py-14 text-center text-sm text-muted-foreground">
            Chưa có giao dịch phù hợp với bộ lọc.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-semibold">Thời gian</th>
                  <th className="px-5 py-3 font-semibold">Loại giao dịch</th>
                  <th className="px-5 py-3 font-semibold">Phương thức</th>
                  <th className="px-5 py-3 text-right font-semibold">Số tiền</th>
                  <th className="px-5 py-3 text-right font-semibold">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr
                    key={transaction.paymentTransactionId}
                    className="border-b last:border-0"
                  >
                    <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                      {formatTransactionDate(
                        transaction.paidAt ?? transaction.createAt,
                      )}
                    </td>
                    <td className="px-5 py-4 font-medium">
                      {formatTransactionTypeLabel(transaction.transactionType)}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {formatPaymentMethodLabel(transaction.paymentMethod)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-semibold">
                      {formatWalletMoney(
                        getTransactionAmount(transaction),
                        transaction.currency,
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Badge
                        variant="outline"
                        className={getStatusClassName(transaction.paymentStatus)}
                      >
                        {formatStatusLabel(transaction.paymentStatus)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!transactionsQuery.isLoading && !transactionsQuery.isError ? (
          <div className="flex items-center justify-between gap-4 border-t px-5 py-3">
            <p className="text-sm text-muted-foreground">
              Trang <span className="font-medium text-foreground">{page + 1}</span>
              {meta ? ` · ${meta.currentElements} giao dịch` : ""}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasPrevious || transactionsQuery.isFetching}
                onClick={() => setPage((value) => Math.max(value - 1, 0))}
              >
                <ChevronLeft className="size-4" />
                Trước
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasNext || transactionsQuery.isFetching}
                onClick={() => setPage((value) => value + 1)}
              >
                Tiếp
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        ) : null}
      </Card>
    </section>
  );
}

export default AdminTransactionHistory;

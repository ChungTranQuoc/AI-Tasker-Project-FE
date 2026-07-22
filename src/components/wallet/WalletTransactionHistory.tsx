import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  RotateCcw,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type {
  PaymentTransactionResponse,
  UserWalletResponse,
} from "@/types/payment.type";
import { formatSignedWalletMoney } from "./walletFormat";

type WalletTransactionStatus = "SUCCESS" | "PENDING" | "FAILED" | "EXPIRED";

type WalletTransaction = {
  id: number;
  title: string;
  date: string;
  amount: number;
  status: WalletTransactionStatus;
  type: "deposit" | "payment" | "withdraw" | "refund" | "failed";
};

type WalletTransactionHistoryProps = {
  isLoading: boolean;
  transactions: PaymentTransactionResponse[];
  wallet?: UserWalletResponse;
};

function getTransactionIcon(transaction: WalletTransaction) {
  switch (transaction.type) {
    case "deposit":
      return { icon: ArrowDownLeft, className: "bg-emerald-50 text-emerald-600" };
    case "payment":
      return { icon: CreditCard, className: "bg-orange-50 text-orange-600" };
    case "withdraw":
      return { icon: ArrowUpRight, className: "bg-orange-50 text-orange-600" };
    case "refund":
      return { icon: RotateCcw, className: "bg-emerald-50 text-emerald-600" };
    default:
      return { icon: X, className: "bg-red-50 text-red-600" };
  }
}

function getStatusClassName(status: WalletTransactionStatus) {
  switch (status) {
    case "SUCCESS":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING":
      return "border-orange-200 bg-orange-50 text-orange-700";
    case "FAILED":
    case "EXPIRED":
      return "border-red-200 bg-red-50 text-red-700";
    default:
      return "";
  }
}

const statusLabels: Record<WalletTransactionStatus, string> = {
  EXPIRED: "Đã hết hạn",
  FAILED: "Thất bại",
  PENDING: "Đang chờ",
  SUCCESS: "Thành công",
};

const formatTransactionDate = (value?: string | null) => {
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

const getTransactionTitle = (transaction: PaymentTransactionResponse) =>
  transaction.description ||
  transaction.transactionType.replaceAll("_", " ").toLowerCase();

const mapTransaction = (
  transaction: PaymentTransactionResponse,
  wallet?: UserWalletResponse,
): WalletTransaction => {
  const isOutgoing =
    Boolean(wallet) && transaction.sourceWalletId === wallet?.userWalletId;
  const isIncoming =
    Boolean(wallet) && transaction.targetWalletId === wallet?.userWalletId;
  const signedAmount = isOutgoing
    ? -(transaction.fromAmount ?? transaction.amount ?? 0)
    : isIncoming
      ? transaction.receiveAmount ?? transaction.amount ?? 0
      : transaction.amount ?? 0;
  const type = transaction.transactionType.includes("DEPOSIT")
    ? "deposit"
    : transaction.transactionType.includes("WITHDRAW")
      ? "withdraw"
      : transaction.transactionType.includes("REFUND")
        ? "refund"
        : transaction.paymentStatus === "FAILED"
          ? "failed"
          : "payment";

  return {
    id: transaction.paymentTransactionId,
    title: getTransactionTitle(transaction),
    date: formatTransactionDate(transaction.paidAt ?? transaction.createAt),
    amount: signedAmount,
    status: transaction.paymentStatus as WalletTransactionStatus,
    type,
  };
};

function WalletTransactionHistory({
  isLoading,
  transactions,
  wallet,
}: WalletTransactionHistoryProps) {
  const displayTransactions = transactions.map((transaction) =>
    mapTransaction(transaction, wallet),
  );

  return (
    <Card className="rounded-2xl border bg-card p-6 shadow-none">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground">Lịch sử giao dịch</h2>
      </div>

      <div className="max-h-[28rem] space-y-4 overflow-y-auto pr-2">
        {isLoading ? (
          <p className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground">
            Đang tải giao dịch...
          </p>
        ) : null}

        {!isLoading && displayTransactions.length === 0 ? (
          <p className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground">
            Chưa có giao dịch ví.
          </p>
        ) : null}

        {displayTransactions.map((transaction) => {
          const { icon: Icon, className } = getTransactionIcon(transaction);
          const isPositive = transaction.amount > 0;

          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-5 rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className={`flex size-12 shrink-0 items-center justify-center rounded-full ${className}`}
                >
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bold capitalize text-foreground">
                    {transaction.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {transaction.date}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  className={`text-lg font-bold ${
                    isPositive
                      ? "text-emerald-600"
                      : transaction.status === "FAILED"
                        ? "text-red-600"
                        : "text-foreground"
                  }`}
                >
                  {formatSignedWalletMoney(transaction.amount)}
                </p>
                <Badge
                  variant="outline"
                  className={`mt-2 rounded-full px-3 text-[10px] font-bold ${getStatusClassName(transaction.status)}`}
                >
                  {statusLabels[transaction.status]}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default WalletTransactionHistory;

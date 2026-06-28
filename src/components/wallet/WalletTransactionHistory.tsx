import { ArrowDownLeft, ArrowUpRight, CreditCard, RotateCcw, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatSignedWalletMoney } from "./walletFormat";

type WalletTransactionStatus = "COMPLETED" | "PENDING" | "FAILED";

type WalletTransaction = {
  id: number;
  title: string;
  date: string;
  amount: number;
  status: WalletTransactionStatus;
  type: "deposit" | "payment" | "withdraw" | "refund" | "failed";
};

const transactions: WalletTransaction[] = [
  {
    id: 1,
    title: "Deposit to wallet",
    date: "Jun 27, 2026 • 10:30 AM",
    amount: 2_000_000,
    status: "COMPLETED",
    type: "deposit",
  },
  {
    id: 2,
    title: "AI Chatbot Development Payment",
    date: "Jun 26, 2026 • 08:15 PM",
    amount: -750_000,
    status: "COMPLETED",
    type: "payment",
  },
  {
    id: 3,
    title: "Withdrawal to Bank Account",
    date: "Jun 25, 2026 • 04:45 PM",
    amount: -1_000_000,
    status: "PENDING",
    type: "withdraw",
  },
  {
    id: 4,
    title: "Project Refund Received",
    date: "Jun 24, 2026 • 09:10 AM",
    amount: 300_000,
    status: "COMPLETED",
    type: "refund",
  },
  {
    id: 5,
    title: "Document Intel Payment",
    date: "Jun 23, 2026 • 02:20 PM",
    amount: -500_000,
    status: "FAILED",
    type: "failed",
  },
  {
    id: 6,
    title: "Marketplace Service Payment",
    date: "Jun 22, 2026 • 01:05 PM",
    amount: -1_250_000,
    status: "COMPLETED",
    type: "payment",
  },
];

function getTransactionIcon(transaction: WalletTransaction) {
  switch (transaction.type) {
    case "deposit":
      return { icon: ArrowDownLeft, className: "bg-emerald-50 text-emerald-600" };
    case "payment":
      return { icon: CreditCard, className: "bg-blue-50 text-blue-600" };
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
    case "COMPLETED":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING":
      return "border-orange-200 bg-orange-50 text-orange-700";
    case "FAILED":
      return "border-red-200 bg-red-50 text-red-700";
    default:
      return "";
  }
}

function WalletTransactionHistory() {
  return (
    <Card className="rounded-2xl border bg-white p-6 shadow-none">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-zinc-950">Transaction History</h2>
      </div>

      <div className="max-h-[28rem] space-y-4 overflow-y-auto pr-2">
        {transactions.map((transaction) => {
          const { icon: Icon, className } = getTransactionIcon(transaction);
          const isPositive = transaction.amount > 0;

          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-5 rounded-xl border bg-white p-4 shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className={`flex size-12 shrink-0 items-center justify-center rounded-full ${className}`}>
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bold text-zinc-950">{transaction.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{transaction.date}</p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p className={`text-lg font-bold ${isPositive ? "text-emerald-600" : transaction.status === "FAILED" ? "text-red-600" : "text-zinc-950"}`}>
                  {formatSignedWalletMoney(transaction.amount)}
                </p>
                <Badge variant="outline" className={`mt-2 rounded-full px-3 text-[10px] font-bold ${getStatusClassName(transaction.status)}`}>
                  {transaction.status}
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

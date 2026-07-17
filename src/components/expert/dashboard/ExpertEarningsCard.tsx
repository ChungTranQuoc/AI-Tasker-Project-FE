import { TrendingUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type {
  PaymentTransactionResponse,
  UserWalletResponse,
} from "@/types/payment.type";

type ExpertEarningsCardProps = {
  wallet?: UserWalletResponse;
  transactions: PaymentTransactionResponse[];
  isLoading?: boolean;
};

const formatMoney = (value: number) =>
  `${value.toLocaleString("vi-VN")} VND`;

function isThisMonth(value?: string | null) {
  if (!value) return false;

  const date = new Date(value);
  const now = new Date();

  return (
    !Number.isNaN(date.getTime()) &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}

function ExpertEarningsCard({
  wallet,
  transactions,
  isLoading = false,
}: ExpertEarningsCardProps) {
  const monthEarnings = transactions
    .filter(
      (transaction) =>
        transaction.paymentStatus === "SUCCESS" &&
        transaction.transactionType === "PROJECT_ESCROW_RELEASE" &&
        isThisMonth(transaction.paidAt ?? transaction.createAt),
    )
    .reduce(
      (sum, transaction) =>
        sum + (transaction.receiveAmount ?? transaction.amount ?? 0),
      0,
    );
  const pendingWithdrawal = wallet?.requestWithdrawal
    ? wallet.amountRequestWithdrawal ?? 0
    : 0;

  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-sm font-medium uppercase text-muted-foreground">
          Total Earnings (MTD)
        </p>

        <h2 className="mt-4 text-5xl font-bold text-foreground">
          {isLoading ? <Spinner /> : formatMoney(monthEarnings)}
        </h2>

        <p className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-700">
          <TrendingUp className="size-4" />
          Wallet balance: {formatMoney(wallet?.balance ?? 0)}
        </p>

        <div className="my-28 border-t" />

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            Withdrawal Pending
          </div>

          <p className="font-bold text-foreground">
            {formatMoney(pendingWithdrawal)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default ExpertEarningsCard;

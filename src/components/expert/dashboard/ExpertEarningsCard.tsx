import { Clock3, TrendingUp, WalletCards } from "lucide-react";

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
        ["PROJECT_ESCROW_RELEASE", "EXPERT_SERVICE_PURCHASE"].includes(
          transaction.transactionType,
        ) &&
        (transaction.receiverId === wallet?.userId ||
          transaction.targetWalletId === wallet?.userWalletId) &&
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
    <Card className="h-full">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Thu nhập tháng này
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Khoản dự án và dịch vụ đã thanh toán
            </p>
          </div>
          <TrendingUp className="size-5 text-emerald-600" />
        </div>

        <h2 className="mt-5 text-3xl font-bold text-foreground">
          {isLoading ? <Spinner /> : formatMoney(monthEarnings)}
        </h2>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border bg-muted/30 p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <WalletCards className="size-4" />
              Số dư khả dụng
            </div>
            <p className="mt-2 font-bold text-foreground">
              {formatMoney(wallet?.balance ?? 0)}
            </p>
          </div>
          <div className="rounded-md border bg-muted/30 p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock3 className="size-4" />
              Rút tiền đang chờ
            </div>
            <p className="mt-2 font-bold text-foreground">
              {formatMoney(pendingWithdrawal)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ExpertEarningsCard;

import { useState } from "react";

import SepayPaymentDialog from "@/components/payments/SepayPaymentDialog";
import WalletBalanceCard from "@/components/wallet/WalletBalanceCard";
import WalletProfileCard from "@/components/wallet/WalletProfileCard";
import WalletTransactionHistory from "@/components/wallet/WalletTransactionHistory";
import { useWalletDashboard } from "@/hooks/useWalletDashboard";
import type { WalletDepositPaymentResponse } from "@/types/payment.type";

function WalletDashboard() {
  const [latestDepositPayment, setLatestDepositPayment] =
    useState<WalletDepositPaymentResponse | null>(null);
  const {
    bankAccountQuery,
    createDepositMutation,
    integrateBankAccountMutation,
    requestWithdrawalMutation,
    transactionsQuery,
    verifyBankAccountOtpMutation,
    walletQuery,
  } = useWalletDashboard();

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-2 py-4">
      <div className="grid gap-6 xl:grid-cols-[28rem_minmax(0,1fr)]">
        <WalletProfileCard />
        <WalletBalanceCard
          bankAccount={bankAccountQuery.data}
          isBankAccountSubmitting={
            integrateBankAccountMutation.isPending ||
            verifyBankAccountOtpMutation.isPending
          }
          isDepositSubmitting={createDepositMutation.isPending}
          isWithdrawSubmitting={requestWithdrawalMutation.isPending}
          isLoading={walletQuery.isLoading}
          wallet={walletQuery.data}
          onBankAccountSubmit={(payload) =>
            integrateBankAccountMutation.mutateAsync(payload)
          }
          onBankAccountOtpSubmit={(otp) =>
            verifyBankAccountOtpMutation.mutateAsync({ otp })
          }
          onDepositSubmit={(amount) =>
            createDepositMutation.mutate(amount, {
              onSuccess: (payment) => {
                setLatestDepositPayment(payment);
              },
            })
          }
          onWithdrawSubmit={(amount) =>
            requestWithdrawalMutation.mutate(amount)
          }
        />
      </div>

      <SepayPaymentDialog
        open={Boolean(latestDepositPayment)}
        onOpenChange={(open) => {
          if (!open) {
            setLatestDepositPayment(null);
            void Promise.all([
              walletQuery.refetch(),
              transactionsQuery.refetch(),
            ]);
          }
        }}
        payment={latestDepositPayment}
        title="Thanh toán nạp ví qua SePay"
      />

      <WalletTransactionHistory
        isLoading={transactionsQuery.isLoading}
        transactions={transactionsQuery.data ?? []}
        wallet={walletQuery.data}
      />
    </div>
  );
}

export default WalletDashboard;

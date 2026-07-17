import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Landmark, ReceiptText, RefreshCcw, XCircle } from "lucide-react";
import { toast } from "react-toastify";

import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { ReferenceType } from "@/types/notification.type";
import type { PaymentTransactionResponse, UserWalletResponse } from "@/types/payment.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";

const withdrawalRequestsQueryKey = ["wallet", "withdrawal-requests"] as const;
const WITHDRAW_REFERENCE_TYPES: ReferenceType[] = ["WITHDRAW"];

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

function AdminWithdrawalRequestsDashboard() {
  const queryClient = useQueryClient();
  useMarkNotificationsReadByReference(WITHDRAW_REFERENCE_TYPES);
  const [approvalTarget, setApprovalTarget] =
    useState<UserWalletResponse | null>(null);
  const [rejectionTarget, setRejectionTarget] =
    useState<UserWalletResponse | null>(null);

  const requestsQuery = useQuery({
    queryKey: withdrawalRequestsQueryKey,
    queryFn: paymentApi.getWithdrawalRequests,
  });

  const approveMutation = useMutation<
    PaymentTransactionResponse,
    ApiError,
    number
  >({
    mutationFn: paymentApi.approveWithdrawal,
    onSuccess: async () => {
      toast.success("Manual withdrawal confirmed");
      setApprovalTarget(null);
      await queryClient.invalidateQueries({
        queryKey: withdrawalRequestsQueryKey,
      });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const rejectMutation = useMutation<UserWalletResponse, ApiError, number>({
    mutationFn: paymentApi.rejectWithdrawal,
    onSuccess: async () => {
      toast.success("Withdrawal rejected");
      setRejectionTarget(null);
      await queryClient.invalidateQueries({
        queryKey: withdrawalRequestsQueryKey,
      });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const requests = requestsQuery.data ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Withdrawal Requests
          </h1>
          <p className="mt-1 text-muted-foreground">
            Review expert bank details, transfer manually, then confirm or reject the request.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={requestsQuery.isFetching}
          onClick={() => void requestsQuery.refetch()}
        >
          <RefreshCcw
            className={requestsQuery.isFetching ? "size-4 animate-spin" : "size-4"}
          />
          Refresh
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">User</th>
                  <th className="px-4 py-4">Wallet</th>
                  <th className="px-4 py-4">Bank Account</th>
                  <th className="px-4 py-4">Requested Amount</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Updated</th>
                  <th className="px-4 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {requestsQuery.isLoading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Loading withdrawal requests...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!requestsQuery.isLoading && requests.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-16">
                      <div className="flex flex-col items-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <ReceiptText className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">
                          No withdrawal requests
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          New requests will appear here after users submit them.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : null}

                {requests.map((wallet) => (
                  <tr
                    key={wallet.userWalletId}
                    className="border-t transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-5">
                      <div className="font-semibold">
                        {wallet.fullName || wallet.username || "Unknown user"}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {wallet.email || "No email"}
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <div className="font-medium">#{wallet.userWalletId}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Balance: {formatWalletMoney(wallet.balance, wallet.currency)}
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      {wallet.bankAccount ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-medium">
                            <Landmark className="size-4 text-primary" />
                            {wallet.bankAccount.bankCode}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Account:{" "}
                            <span className="font-semibold text-foreground">
                              {wallet.bankAccount.accountNumber}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Holder:{" "}
                            <span className="font-semibold text-foreground">
                              {wallet.bankAccount.accountHolderName}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-destructive">
                          Missing verified bank account
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-5 font-semibold text-primary">
                      {formatWalletMoney(
                        wallet.amountRequestWithdrawal ?? 0,
                        wallet.currency,
                      )}
                    </td>
                    <td className="px-4 py-5">
                      <Badge className="border border-orange-200 bg-orange-50 text-orange-700">
                        Pending
                      </Badge>
                    </td>
                    <td className="px-4 py-5 text-muted-foreground">
                      {formatDate(wallet.updateAt)}
                    </td>
                    <td className="px-4 py-5">
                      <div className="flex flex-wrap justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={approveMutation.isPending || rejectMutation.isPending}
                          onClick={() => setRejectionTarget(wallet)}
                        >
                          <XCircle className="size-4" />
                          Reject
                        </Button>
                        <Button
                          type="button"
                          disabled={
                            approveMutation.isPending ||
                            rejectMutation.isPending ||
                            !wallet.bankAccount
                          }
                          onClick={() => setApprovalTarget(wallet)}
                        >
                          <CheckCircle2 className="size-4" />
                          Confirm
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <ConfirmActionDialog
        open={Boolean(approvalTarget)}
        onOpenChange={(open) => {
          if (!open) setApprovalTarget(null);
        }}
        title="Confirm manual transfer?"
        description="Only confirm after you have manually transferred the requested amount to the expert bank account. This will deduct the amount from the expert wallet and create a withdrawal transaction."
        confirmLabel="Confirm transfer"
        isPending={approveMutation.isPending}
        onConfirm={() => {
          if (!approvalTarget) return;
          approveMutation.mutate(approvalTarget.userWalletId);
        }}
      />

      <ConfirmActionDialog
        open={Boolean(rejectionTarget)}
        onOpenChange={(open) => {
          if (!open) setRejectionTarget(null);
        }}
        title="Reject withdrawal?"
        description="This will cancel the pending withdrawal request and keep the expert wallet balance unchanged."
        confirmLabel="Reject"
        destructive
        isPending={rejectMutation.isPending}
        onConfirm={() => {
          if (!rejectionTarget) return;
          rejectMutation.mutate(rejectionTarget.userWalletId);
        }}
      />
    </section>
  );
}

export default AdminWithdrawalRequestsDashboard;

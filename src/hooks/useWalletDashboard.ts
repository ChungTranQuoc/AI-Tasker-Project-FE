import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  ProjectPaymentResponse,
  UserBankAccountRequest,
  UserBankAccountResponse,
} from "@/types/payment.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";

export const walletQueryKeys = {
  myWallet: ["wallet", "my"] as const,
  transactions: ["wallet", "transactions", "my"] as const,
  bankAccount: ["wallet", "bank-account", "my"] as const,
};

export const useWalletDashboard = () => {
  const queryClient = useQueryClient();

  const walletQuery = useQuery({
    queryKey: walletQueryKeys.myWallet,
    queryFn: paymentApi.getMyWallet,
  });

  const transactionsQuery = useQuery({
    queryKey: walletQueryKeys.transactions,
    queryFn: paymentApi.getMyTransactions,
  });

  const bankAccountQuery = useQuery({
    queryKey: walletQueryKeys.bankAccount,
    queryFn: paymentApi.getMyBankAccount,
  });

  const integrateBankAccountMutation = useMutation<
    UserBankAccountResponse,
    ApiError,
    UserBankAccountRequest
  >({
    mutationFn: paymentApi.integrateBankAccount,
    onSuccess: async () => {
      toast.success("Bank account verified");
      await queryClient.invalidateQueries({
        queryKey: walletQueryKeys.bankAccount,
      });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const createDepositMutation = useMutation<
    ProjectPaymentResponse,
    ApiError,
    number
  >({
    mutationFn: (amount) => {
      const walletId = walletQuery.data?.userWalletId;

      if (!walletId) {
        throw new Error("Wallet is not ready");
      }

      return paymentApi.createSepayWalletDeposit({ walletId, amount });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  return {
    walletQuery,
    transactionsQuery,
    bankAccountQuery,
    integrateBankAccountMutation,
    createDepositMutation,
  };
};

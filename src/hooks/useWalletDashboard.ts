import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  BankAccountOtpVerifyRequest,
  UserBankAccountRequest,
  UserBankAccountResponse,
  UserWalletResponse,
  WalletDepositPaymentResponse,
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
    refetchInterval: 10_000,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const transactionsQuery = useQuery({
    queryKey: walletQueryKeys.transactions,
    queryFn: paymentApi.getMyTransactions,
    refetchInterval: 10_000,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const bankAccountQuery = useQuery({
    queryKey: walletQueryKeys.bankAccount,
    queryFn: paymentApi.getMyBankAccount,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const integrateBankAccountMutation = useMutation<
    UserBankAccountResponse,
    ApiError,
    UserBankAccountRequest
  >({
    mutationFn: paymentApi.integrateBankAccount,
    onSuccess: async () => {
      toast.success("Đã gửi mã OTP liên kết tài khoản ngân hàng");
      await queryClient.invalidateQueries({
        queryKey: walletQueryKeys.bankAccount,
      });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const verifyBankAccountOtpMutation = useMutation<
    UserBankAccountResponse,
    ApiError,
    BankAccountOtpVerifyRequest
  >({
    mutationFn: paymentApi.verifyBankAccountOtp,
    onSuccess: async () => {
      toast.success("Đã liên kết tài khoản ngân hàng");
      await queryClient.invalidateQueries({
        queryKey: walletQueryKeys.bankAccount,
      });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const createDepositMutation = useMutation<
    WalletDepositPaymentResponse,
    ApiError,
    number
  >({
    mutationFn: (amount) => {
      const walletId = walletQuery.data?.userWalletId;

      if (!walletId) {
        throw new Error("Ví chưa sẵn sàng");
      }

      return paymentApi.createSepayWalletDeposit({ walletId, amount });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const requestWithdrawalMutation = useMutation<
    UserWalletResponse,
    ApiError,
    number
  >({
    mutationFn: (amount) => {
      const walletId = walletQuery.data?.userWalletId;

      if (!walletId) {
        throw new Error("Ví chưa sẵn sàng");
      }

      return paymentApi.requestWalletWithdrawal({ walletId, amount });
    },
    onSuccess: async () => {
      toast.success("Đã gửi yêu cầu rút tiền");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: walletQueryKeys.myWallet }),
        queryClient.invalidateQueries({
          queryKey: walletQueryKeys.transactions,
        }),
      ]);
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
    verifyBankAccountOtpMutation,
    createDepositMutation,
    requestWithdrawalMutation,
  };
};

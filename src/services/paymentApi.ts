import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
    AdminTransactionsPage,
    AdminTransactionsRequest,
    BankAccountOtpVerifyRequest,
    PaymentTransactionResponse,
    ProjectPaymentResponse,
    SepayPurchasePaymentResponse,
    UserBankAccountRequest,
    UserBankAccountResponse,
    UserWalletResponse,
    WalletDepositPaymentResponse,
} from "@/types/payment.type";


export const paymentApi = {
  createSepayInvitationPayment: async (
    invitationId: number,
  ): Promise<ProjectPaymentResponse> => {
    const response = await api.post<APIResponse<ProjectPaymentResponse>>(
      `/invitations/${invitationId}/payments`,
    );
    return response.data.result;
  },

  createWalletInvitationPayment: async (
    invitationId: number,
  ): Promise<ProjectPaymentResponse> => {
    const response = await api.post<APIResponse<ProjectPaymentResponse>>(
      `/invitations/${invitationId}/payments/wallet`,
    );
    return response.data.result;
  },

  createSepayAIServicePayment: async (
    serviceId: number,
  ): Promise<SepayPurchasePaymentResponse> => {
    const response = await api.post<APIResponse<SepayPurchasePaymentResponse>>(
      `/expert-Service/${serviceId}/purchase/sepay`,
    );
    return response.data.result;
  },

  createSepayProposalPayment: async (
    proposalId: number,
  ): Promise<SepayPurchasePaymentResponse> => {
    const response = await api.post<APIResponse<SepayPurchasePaymentResponse>>(
      `/applications/proposals/${proposalId}/unlock/sepay`,
    );
    return response.data.result;
  },

  cancelSepayPayment: async (paymentCode: string): Promise<void> => {
    await api.post(
      `/payments/sepay/${encodeURIComponent(paymentCode)}/cancel`,
    );
  },

  getMyWallet: async (): Promise<UserWalletResponse> => {
    const response = await api.get<APIResponse<UserWalletResponse>>(
      "/wallet/my",
    );
    return response.data.result;
  },

  getAdminWalletBalance: async (): Promise<UserWalletResponse> => {
    const response = await api.get<APIResponse<UserWalletResponse>>(
      "/wallet/admin/balance",
    );
    return response.data.result;
  },

  getMyTransactions: async (): Promise<PaymentTransactionResponse[]> => {
    const response = await api.get<APIResponse<PaymentTransactionResponse[]>>(
      "/wallet/transactions/my",
    );
    return response.data.result ?? [];
  },

  getAdminTransactions: async (
    request: AdminTransactionsRequest,
  ): Promise<AdminTransactionsPage> => {
    const response = await api.get<APIResponse<AdminTransactionsPage>>(
      "/wallet/admin/transactions",
      { params: request },
    );
    return response.data.result;
  },

  getMyBankAccount: async (): Promise<UserBankAccountResponse | null> => {
    const response = await api.get<APIResponse<UserBankAccountResponse | null>>(
      "/wallet/bank-account/my",
    );
    return response.data.result ?? null;
  },

  integrateBankAccount: async (
    payload: UserBankAccountRequest,
  ): Promise<UserBankAccountResponse> => {
    const response = await api.post<APIResponse<UserBankAccountResponse>>(
      "/wallet/bank-account",
      payload,
    );
    return response.data.result;
  },

  verifyBankAccountOtp: async (
    payload: BankAccountOtpVerifyRequest,
  ): Promise<UserBankAccountResponse> => {
    const response = await api.post<APIResponse<UserBankAccountResponse>>(
      "/wallet/bank-account/verify",
      payload,
    );
    return response.data.result;
  },

  requestWalletWithdrawal: async ({
    walletId,
    amount,
  }: {
    walletId: number;
    amount: number;
  }): Promise<UserWalletResponse> => {
    const response = await api.post<APIResponse<UserWalletResponse>>(
      `/wallet/${walletId}/withdraw/request`,
      { amount },
    );
    return response.data.result;
  },

  getWithdrawalRequests: async (): Promise<UserWalletResponse[]> => {
    const response = await api.get<APIResponse<UserWalletResponse[]>>(
      "/wallet/withdraw/requests",
    );
    return response.data.result ?? [];
  },

  approveWithdrawal: async (
    walletId: number,
  ): Promise<PaymentTransactionResponse> => {
    const response = await api.post<APIResponse<PaymentTransactionResponse>>(
      `/wallet/${walletId}/withdraw/approve`,
    );
    return response.data.result;
  },

  rejectWithdrawal: async (
    walletId: number,
  ): Promise<UserWalletResponse> => {
    const response = await api.post<APIResponse<UserWalletResponse>>(
      `/wallet/${walletId}/withdraw/reject`,
    );
    return response.data.result;
  },

  createSepayWalletDeposit: async ({
    walletId,
    amount,
  }: {
    walletId: number;
    amount: number;
  }): Promise<WalletDepositPaymentResponse> => {
    const response = await api.post<APIResponse<WalletDepositPaymentResponse>>(
      `/wallet/${walletId}/deposit/sepay`,
      { amount },
    );
    return response.data.result;
  },
};

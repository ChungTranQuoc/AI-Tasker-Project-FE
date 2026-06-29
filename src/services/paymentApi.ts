import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
    PaymentTransactionResponse,
    ProjectPaymentResponse,
    UserBankAccountRequest,
    UserBankAccountResponse,
    UserWalletResponse,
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

  getMyWallet: async (): Promise<UserWalletResponse> => {
    const response = await api.get<APIResponse<UserWalletResponse>>(
      "/wallet/my",
    );
    return response.data.result;
  },

  getMyTransactions: async (): Promise<PaymentTransactionResponse[]> => {
    const response = await api.get<APIResponse<PaymentTransactionResponse[]>>(
      "/wallet/transactions/my",
    );
    return response.data.result ?? [];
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

  createSepayWalletDeposit: async ({
    walletId,
    amount,
  }: {
    walletId: number;
    amount: number;
  }): Promise<ProjectPaymentResponse> => {
    const response = await api.post<APIResponse<ProjectPaymentResponse>>(
      `/wallet/${walletId}/deposit/sepay`,
      { amount },
    );
    return response.data.result;
  },
};

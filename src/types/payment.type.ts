import type { PageResponse } from "@/types/dashboard-kit";

export type PaymentMethod = "WALLET" | "SEPAY";

export type SepayCheckoutFormResponse = {
    actionUrl: string;
    method?: string;
    fields: Record<string, string | number>; 
}

export type PaymentStatus =
    | "PENDING"
    | "SUCCESS"
    | "FAILED"
    | "EXPIRED"
    | "CANCELED";

export type PaymentTransactionResponse = {
    paymentTransactionId: number;
    projectEscrowId?: number | null;
    expertServiceId?: number | null;
    senderId?: number | null;
    receiverId?: number | null;
    sourceWalletId?: number | null;
    targetWalletId?: number | null;
    amount: number;
    fromAmount?: number | null;
    receiveAmount?: number | null;
    currency?: string;
    transactionType: string;
    paymentMethod: string;
    paymentStatus: PaymentStatus | string;
    referenceId?: number | null;
    paymentReferenceType?: string | null;
    providerName?: string | null;
    providerTransactionCode?: string | null;
    paymentCode?: string | null;
    providerContent?: string | null;
    description?: string | null;
    paidAt?: string | null;
    expiredAt?: string | null;
    createAt?: string | null;
    updateAt?: string | null;
}

export type AdminTransactionsRequest = {
    page: number;
    size: number;
    status?: PaymentStatus;
    transactionType?: string;
}

export type AdminTransactionsPage = PageResponse<PaymentTransactionResponse>;

export type UserWalletResponse = {
    userWalletId: number;
    userId: number;
    balance: number;
    frozenBalance?: number | null;
    currency?: string;
    status?: string;
    requestWithdrawal?: boolean | null;
    amountRequestWithdrawal?: number | null;
    username?: string | null;
    fullName?: string | null;
    email?: string | null;
    bankAccount?: UserBankAccountResponse | null;
    createAt?: string | null;
    updateAt?: string | null;
}

export type UserBankAccountResponse = {
    userBankAccountId: number;
    bankCode: string;
    accountNumber: string;
    accountHolderName: string;
    verified: boolean;
    isDefault: boolean;
    createAt?: string | null;
    updateAt?: string | null;
}

export type UserBankAccountRequest = {
    bankCode: string;
    accountNumber: string;
    accountHolderName: string;
}

export type BankAccountOtpVerifyRequest = {
    otp: string;
}

export type InvoiceResponse = {
    invoiceId: number;
    invoiceCode: string;
    clientId?: number | null;
    expertId?: number | null;
    invoiceType: string;
    invoiceStatus: string;
    projectId?: number | null;
    projectEscrowId?: number | null;
    serviceOrderId?: number | null;
    paymentTransactionId?: number | null;
    subtotalAmount: number;
    platformFee: number;
    taxAmount: number;
    discountAmount: number;
    totalAmount: number;
    currency: string;
    paymentMethod: string;
    description?: string | null;
    paidAt?: string | null;
    createAt?: string | null;
    createdAt?: string | null;
}

export type PurchaseResponse = {
    message?: string;
    paymentTransactionId?: number | null;
    invoice?: InvoiceResponse | null;
    clientServiceId?: number | null;
    amount?: number | null;
    currency?: string | null;
    paymentMethod?: string | null;
    paymentStatus?: PaymentStatus | string | null;
}

export type SepayPaymentResponse = {
    paymentTransactionId: number;
    senderId?: number | null;
    receiverId?: number | null;
    amount: number;
    currency?: string;
    transactionType?: string;
    paymentMethod: string;
    paymentStatus: string;
    paymentReferenceType?: string;
    referenceId?: number | null;
    providerName?: string | null;
    description?: string | null;
    paymentCode?: string;
    checkoutForm?: SepayCheckoutFormResponse | null;
    expiredAt?: string | null;
    createAt?: string | null;
    updateAt?: string | null;
}

export type ProjectPaymentResponse = SepayPaymentResponse & {
    invitationId?: number | null;
}

export type WalletDepositPaymentResponse = SepayPaymentResponse & {
    walletId?: number | null;
    userId?: number | null;
}

export type SepayPurchasePaymentResponse = SepayPaymentResponse & {
    receiverId?: number | null;
}

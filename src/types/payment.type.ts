export type PaymentMethod = "WALLET" | "SEPAY";

export type SepayCheckoutFormResponse = {
    actionUrl: string;
    method?: string;
    fields: Record<string, string | number>; 
}

export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "EXPIRED";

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

export type UserWalletResponse = {
    userWalletId: number;
    userId: number;
    balance: number;
    frozenBalance?: number | null;
    currency?: string;
    status?: string;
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

export type InvoiceResponse = {
    invoiceId: number;
    invoiceCode: string;
    invoiceType: string;
    invoiceStatus: string;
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
}

export type PurchaseResponse = {
    message: string;
    paymentTransactionId?: number | null;
    invoice?: InvoiceResponse | null;
    clientServiceId?: number | null;
}

export type ProjectPaymentResponse =  {
    paymentTransactionId: number;
    invitationId?: number | null;
    walletId?: number | null;
    userId?: number | null;
    senderId?: number | null;
    amount: number;
    fromAmount?: number | null;
    receiveAmount?: number | null;
    currency?: string;
    transactionType?: string;
    paymentMethod: string;
    paymentStatus: string;
    paymentReferenceType?: string;
    referenceId?: number | null;
    providerName?: string | null;
    description?: string | null;
    paymentCode?: string;
    checkoutForm: SepayCheckoutFormResponse;
    expiredAt?: string | null;
    createAt?: string | null;
    updateAt?: string | null;
}

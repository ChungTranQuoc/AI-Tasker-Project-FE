

export type SepayCheckoutFormResponse = {
    actionUrl: string;
    method?: string;
    fields: Record<string, string | number>; 
}

export type ProjectPaymentResponse =  {
    paymentTransactionId: number;
    invitationId: number;
    amount: number;
    paymentMethod: string;
    paymentStatus: string;
    paymentCode: string;
    checkoutForm: SepayCheckoutFormResponse;
}
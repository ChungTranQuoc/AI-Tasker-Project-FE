import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { ProjectPaymentResponse } from "@/types/payment.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";

export const useCreateSepayInvitationPayment = (
  onSuccessPayment: (data: ProjectPaymentResponse) => void,
) => {
  return useMutation<ProjectPaymentResponse, ApiError, number>({
    mutationFn: paymentApi.createSepayInvitationPayment,
    onSuccess: (data) => {
      onSuccessPayment(data);
      toast.success("SePay payment created");
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });
};

export const useCreateSepayInvitationPaymet =
  useCreateSepayInvitationPayment;

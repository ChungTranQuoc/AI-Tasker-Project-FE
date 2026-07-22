import { toast } from "react-toastify";

import { submitSepayCheckoutForm } from "@/utils/sepaySubmitForm";
import type { SepayCheckoutFormResponse } from "@/types/payment.type";

export const safeSubmitSepayCheckoutForm = (
  checkoutForm: SepayCheckoutFormResponse,
) => {
  try {
    submitSepayCheckoutForm(checkoutForm);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Không thể mở trang thanh toán SePay";

    toast.error(message);
  }
};

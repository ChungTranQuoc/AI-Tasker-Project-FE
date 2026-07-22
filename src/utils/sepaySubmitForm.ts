import type { SepayCheckoutFormResponse } from "@/types/payment.type";

export function submitSepayCheckoutForm(
  checkoutForm: SepayCheckoutFormResponse,
) {
  if (!checkoutForm.actionUrl || !checkoutForm.fields) {
    throw new Error("Biểu mẫu thanh toán SePay không hợp lệ");
  }

  const form = document.createElement("form");

  form.method = checkoutForm.method || "POST";
  form.action = checkoutForm.actionUrl;
  form.target = "_self";
  form.style.display = "none";

  Object.entries(checkoutForm.fields).forEach(([key, value]) => {
    const input = document.createElement("input");

    input.type = "hidden";
    input.name = key;
    input.value = String(value);

    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}

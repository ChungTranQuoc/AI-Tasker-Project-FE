import { useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";
import { paymentApi } from "@/services/paymentApi";

function PaymentCancelPage() {
  const [searchParams] = useSearchParams();
  const paymentCode = searchParams.get("paymentCode");
  const requestedCode = useRef<string | null>(null);
  const queryClient = useQueryClient();
  const cancelPaymentMutation = useMutation({
    mutationFn: paymentApi.cancelSepayPayment,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["wallet", "transactions", "my"],
      });
    },
  });

  useEffect(() => {
    if (!paymentCode || requestedCode.current === paymentCode) return;

    requestedCode.current = paymentCode;
    cancelPaymentMutation.mutate(paymentCode);
  }, [cancelPaymentMutation, paymentCode]);

  const description = cancelPaymentMutation.isPending
    ? "Đang ghi nhận yêu cầu hủy giao dịch."
    : cancelPaymentMutation.isError
      ? "Thanh toán đã dừng nhưng chưa thể cập nhật lịch sử giao dịch. Vui lòng quay lại ví và thử lại."
      : "Giao dịch đã được hủy và số dư ví không thay đổi.";

  return (
    <PaymentNotificationView
      variant="cancel"
      title="Đã hủy thanh toán"
      description={description}
      primaryAction="Bảng điều khiển"
      secondaryAction="Quay lại ví"
    />
  );
}

export default PaymentCancelPage;

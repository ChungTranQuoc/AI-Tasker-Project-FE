import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";

function PaymentCancelPage() {
  return (
    <PaymentNotificationView
      variant="cancel"
      title="Đã hủy thanh toán"
      description="Bạn đã hủy thanh toán. Số dư ví không thay đổi."
      primaryAction="Bảng điều khiển"
      secondaryAction="Quay lại ví"
    />
  );
}

export default PaymentCancelPage;

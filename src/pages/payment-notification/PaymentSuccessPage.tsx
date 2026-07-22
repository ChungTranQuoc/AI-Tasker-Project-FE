import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";

function PaymentSuccessPage() {
  return (
    <PaymentNotificationView
      variant="success"
      title="Thanh toán thành công"
      description="Giao dịch của bạn đã được xử lý thành công."
      primaryAction="Bảng điều khiển"
    />
  );
}

export default PaymentSuccessPage;

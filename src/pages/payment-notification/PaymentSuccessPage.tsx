import PaymentNotificationPage from "./PaymentNotificationPage";

function PaymentSuccessPage() {
  return (
    <PaymentNotificationPage
      variant="success"
      title="Thanh toán thành công."
      description="Giao dao dịch của bạn đã được xử lý thành công. cảm ơn bạn đã xử dụng dịch vụ"
      primaryAction="Dashboard"
    />
  );
}

export default PaymentSuccessPage;


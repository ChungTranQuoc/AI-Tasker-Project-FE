import PaymentNotificationPage from "./PaymentNotificationPage";

function PaymentErrorPage() {
  return (
    <PaymentNotificationPage
      variant="error"
      title="Thanh toán thất bại"
      description="Giao dịch của bạn chauw đc xử lý thành công vui lòng quay lại trang chính"
      primaryAction="Thất bại"
      secondaryAction="Quay lại? Dashboard"
      supportText={
        <span>
         cần hỗ trợ <span className="font-semibold text-slate-950">liên hệ trung tâm để được chợ giúp</span>
        </span>
      }
    />
  );
}

export default PaymentErrorPage;


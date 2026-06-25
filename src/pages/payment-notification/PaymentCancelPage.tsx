import PaymentNotificationPage from "./PaymentNotificationPage";

function PaymentCancelPage() {
  return (
    <PaymentNotificationPage
      variant="cancel"
      title="Thanh toán dã bị hủy."
      description="bạn đã hủy quá trình thanh toán. Giao giao dịch chưa đc thực hiện."
      primaryAction="Thanh toán lỗi"
      secondaryAction="Quay lại Dashboard"
    />
  );
}

export default PaymentCancelPage;


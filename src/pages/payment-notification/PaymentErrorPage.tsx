import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";

function PaymentErrorPage() {
  return (
    <PaymentNotificationView
      variant="error"
      title="Thanh toán thất bại"
      description="Không thể hoàn tất giao dịch. Vui lòng kiểm tra ví hoặc thử lại."
      primaryAction="Bảng điều khiển"
      secondaryAction="Quay lại ví"
      supportText={
        <span>
          Bạn cần hỗ trợ?{" "}
          <span className="font-semibold text-foreground">
            Liên hệ bộ phận hỗ trợ để được giúp đỡ.
          </span>
        </span>
      }
    />
  );
}

export default PaymentErrorPage;

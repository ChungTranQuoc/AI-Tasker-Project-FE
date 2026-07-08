import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";

function PaymentSuccessPage() {
  return (
    <PaymentNotificationView
      variant="success"
      title="Payment successful"
      description="Your transaction has been processed successfully."
      primaryAction="Dashboard"
    />
  );
}

export default PaymentSuccessPage;

import PaymentNotificationPage from "./PaymentNotificationPage";

function PaymentSuccessPage() {
  return (
    <PaymentNotificationPage
      variant="success"
      title="Payment successful"
      description="Your transaction has been processed successfully."
      primaryAction="Dashboard"
    />
  );
}

export default PaymentSuccessPage;

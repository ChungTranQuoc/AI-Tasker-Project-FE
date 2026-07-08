import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";

function PaymentCancelPage() {
  return (
    <PaymentNotificationView
      variant="cancel"
      title="Payment canceled"
      description="You canceled the checkout. No wallet balance was changed."
      primaryAction="Dashboard"
      secondaryAction="Back to wallet"
    />
  );
}

export default PaymentCancelPage;

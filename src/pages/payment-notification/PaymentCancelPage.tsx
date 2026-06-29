import PaymentNotificationPage from "./PaymentNotificationPage";

function PaymentCancelPage() {
  return (
    <PaymentNotificationPage
      variant="cancel"
      title="Payment canceled"
      description="You canceled the checkout. No wallet balance was changed."
      primaryAction="Dashboard"
      secondaryAction="Back to wallet"
    />
  );
}

export default PaymentCancelPage;

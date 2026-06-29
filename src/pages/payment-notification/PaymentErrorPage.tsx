import PaymentNotificationPage from "./PaymentNotificationPage";

function PaymentErrorPage() {
  return (
    <PaymentNotificationPage
      variant="error"
      title="Payment failed"
      description="The transaction could not be completed. Please check your wallet or try again."
      primaryAction="Dashboard"
      secondaryAction="Back to wallet"
      supportText={
        <span>
          Need help?{" "}
          <span className="font-semibold text-slate-950">
            Contact support for assistance.
          </span>
        </span>
      }
    />
  );
}

export default PaymentErrorPage;

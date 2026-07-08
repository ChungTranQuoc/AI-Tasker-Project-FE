import PaymentNotificationView from "@/components/payment-notification/PaymentNotificationView";

function PaymentErrorPage() {
  return (
    <PaymentNotificationView
      variant="error"
      title="Payment failed"
      description="The transaction could not be completed. Please check your wallet or try again."
      primaryAction="Dashboard"
      secondaryAction="Back to wallet"
      supportText={
        <span>
          Need help?{" "}
          <span className="font-semibold text-foreground">
            Contact support for assistance.
          </span>
        </span>
      }
    />
  );
}

export default PaymentErrorPage;

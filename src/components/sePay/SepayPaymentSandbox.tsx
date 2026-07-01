import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import type { ProjectPaymentResponse } from "@/types/payment.type";

import { safeSubmitSepayCheckoutForm } from "@/utils/safeSubmitSepayCheckoutForm";
import { toast } from "react-toastify";
import { useCreateSepayInvitationPaymet } from "@/hooks/useCreateSepayInvitationPayment";

function SepayPaymentSandbox() {
  const [invitationId, setInvitationId] = useState("10");
  const [payment, setPayment] = useState<ProjectPaymentResponse | null>(null);

  const createPaymentMutation = useCreateSepayInvitationPaymet(setPayment);

  function handleCreatePayment() {
    const parsedInvitationId = Number(invitationId);

    if (!parsedInvitationId) {
      toast.error("Invitation ID is required");
      return;
    }

    setPayment(null);
    createPaymentMutation.mutate(parsedInvitationId);
  }

  function handleSubmitToSepay() {
    if (!payment?.checkoutForm) return;

    safeSubmitSepayCheckoutForm(payment.checkoutForm);
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-2xl font-bold">SePay Payment Sandbox</h1>

        <Card>
          <CardHeader>
            <CardTitle>Create test payment</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <Input
              value={invitationId}
              onChange={(event) => setInvitationId(event.target.value)}
              placeholder="Invitation ID"
            />

            <Button
              type="button"
              onClick={handleCreatePayment}
              disabled={createPaymentMutation.isPending}
            >
              {createPaymentMutation.isPending
                ? "Creating..."
                : "Create SePay Payment"}
            </Button>
          </CardContent>
        </Card>

        {payment && (
          <Card>
            <CardHeader>
              <CardTitle>Payment Info</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <p>Payment ID: {payment.paymentTransactionId}</p>
              <p>Invitation ID: {payment.invitationId}</p>
              <p>Payment Code: {payment.paymentCode}</p>
              <p>Amount: {payment.amount.toLocaleString("vi-VN")} VND</p>
              <p>Status: {payment.paymentStatus}</p>

              <Button type="button" onClick={handleSubmitToSepay}>
                Submit to SePay
              </Button>

              <pre className="max-h-96 overflow-auto rounded-md bg-slate-950 p-4 text-xs text-white">
                {JSON.stringify(payment, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}

export default SepayPaymentSandbox;

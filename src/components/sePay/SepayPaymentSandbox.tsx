import { useMutation } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";

import SepayPaymentResponseCard from "@/components/payments/SepayPaymentResponseCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { SepayPaymentResponse } from "@/types/payment.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";

import SepaySandboxInputGroup from "./SepaySandboxInputGroup";

type SepayPaymentFlow =
  | "wallet-deposit"
  | "project-escrow"
  | "ai-service"
  | "proposal";

const flowLabels: Record<SepayPaymentFlow, string> = {
  "wallet-deposit": "Wallet deposit",
  "project-escrow": "Project escrow",
  "ai-service": "AI service purchase",
  proposal: "Proposal unlock",
};

const SepayPaymentSandbox = () => {
  const [flow, setFlow] = useState<SepayPaymentFlow>("project-escrow");
  const [walletId, setWalletId] = useState("1");
  const [amount, setAmount] = useState(100000);
  const [invitationId, setInvitationId] = useState("10");
  const [serviceId, setServiceId] = useState("1");
  const [proposalId, setProposalId] = useState("1");
  const [payment, setPayment] = useState<SepayPaymentResponse | null>(null);

  const createPaymentMutation = useMutation<
    SepayPaymentResponse,
    ApiError,
    void
  >({
    mutationFn: async () => {
      if (flow === "wallet-deposit") {
        const parsedWalletId = Number(walletId);

        if (!parsedWalletId || amount < 10000) {
          throw new Error("Wallet ID and amount are required");
        }

        return paymentApi.createSepayWalletDeposit({
          walletId: parsedWalletId,
          amount,
        });
      }

      if (flow === "project-escrow") {
        const parsedInvitationId = Number(invitationId);

        if (!parsedInvitationId) {
          throw new Error("Invitation ID is required");
        }

        return paymentApi.createSepayInvitationPayment(parsedInvitationId);
      }

      if (flow === "ai-service") {
        const parsedServiceId = Number(serviceId);

        if (!parsedServiceId) {
          throw new Error("AI service ID is required");
        }

        return paymentApi.createSepayAIServicePayment(parsedServiceId);
      }

      const parsedProposalId = Number(proposalId);

      if (!parsedProposalId) {
        throw new Error("Proposal ID is required");
      }

      return paymentApi.createSepayProposalPayment(parsedProposalId);
    },
    onSuccess: (data) => {
      setPayment(data);
      toast.success("SePay payment created");
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const helperText = useMemo(() => {
    if (flow === "wallet-deposit") {
      return "Create a pending SePay transaction to top up a wallet.";
    }

    if (flow === "project-escrow") {
      return "Create a pending SePay transaction for accepted project invitation escrow.";
    }

    if (flow === "ai-service") {
      return "Create a pending SePay transaction for buying an AI service.";
    }

    return "Create a pending SePay transaction for unlocking a proposal.";
  }, [flow]);

  const handleCreatePayment = () => {
    setPayment(null);
    createPaymentMutation.mutate();
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold">SePay Payment Sandbox</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create SePay transactions for wallet deposit, project escrow, AI
            service purchase, and proposal unlock.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create SePay transaction</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Payment flow</Label>
              <Select
                value={flow}
                onValueChange={(value) => {
                  setPayment(null);
                  setFlow(value as SepayPaymentFlow);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(flowLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">{helperText}</p>
            </div>

            {flow === "wallet-deposit" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="sepay-wallet-id">Wallet ID</Label>
                  <Input
                    id="sepay-wallet-id"
                    value={walletId}
                    inputMode="numeric"
                    onChange={(event) => setWalletId(event.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sepay-wallet-amount">Amount</Label>
                  <Input
                    id="sepay-wallet-amount"
                    value={formatVndInput(amount)}
                    inputMode="numeric"
                    onChange={(event) =>
                      setAmount(parseVndInput(event.target.value, 0) ?? 0)
                    }
                  />
                </div>
              </div>
            ) : null}

            {flow === "project-escrow" ? (
              <SepaySandboxInputGroup
                id="sepay-invitation-id"
                label="Invitation ID"
                value={invitationId}
                onChange={setInvitationId}
              />
            ) : null}

            {flow === "ai-service" ? (
              <SepaySandboxInputGroup
                id="sepay-service-id"
                label="AI service ID"
                value={serviceId}
                onChange={setServiceId}
              />
            ) : null}

            {flow === "proposal" ? (
              <SepaySandboxInputGroup
                id="sepay-proposal-id"
                label="Proposal ID"
                value={proposalId}
                onChange={setProposalId}
              />
            ) : null}

            <Button
              type="button"
              onClick={handleCreatePayment}
              disabled={createPaymentMutation.isPending}
            >
              {createPaymentMutation.isPending
                ? "Creating..."
                : "Create SePay Transaction"}
            </Button>
          </CardContent>
        </Card>

        {payment ? <SepayPaymentResponseCard payment={payment} /> : null}
      </div>
    </main>
  );
};

export default SepayPaymentSandbox;

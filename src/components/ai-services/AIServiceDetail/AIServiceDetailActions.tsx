import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import InvoiceSummary from "@/components/payments/InvoiceSummary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatServiceFee } from "@/lib/aiServiceFormat";
import { ROUTES } from "@/models/routePath";
import { aiServiceApi } from "@/services/aiServiceApi";
import type { ApiError } from "@/types/ApiError.type";
import type { AIService } from "@/types/aiService.type";
import type { PurchaseResponse } from "@/types/payment.type";
import {
  getPaymentErrorMessage,
  isInsufficientBalanceError,
} from "@/utils/paymentError";

type AIServiceDetailActionsProps = {
  service: AIService;
  isExpert: boolean;
  onBuy?: () => void;
};

function ExpertNotice() {
  return (
    <Card>
      <CardContent className="p-5 text-sm text-muted-foreground">
        <p>You are viewing this AI service as an expert.</p>
        <p className="mt-2">
          You can review the public information here. Buying is not available
          for expert accounts.
        </p>
      </CardContent>
    </Card>
  );
}

function AIServiceDetailActions({
  service,
  isExpert,
  onBuy,
}: AIServiceDetailActionsProps) {
  const navigate = useNavigate();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [purchaseResult, setPurchaseResult] = useState<PurchaseResponse | null>(
    null,
  );

  const summary = useMemo(() => {
    const skills = service.skills ?? [];
    return [
      service.serviceName,
      service.category?.categoryName,
      ...skills.map((item) => item.skillName),
    ]
      .filter(Boolean)
      .join(" - ");
  }, [service]);

  const purchaseMutation = useMutation<PurchaseResponse, ApiError, number>({
    mutationFn: aiServiceApi.purchaseAIService,
    onSuccess: (response) => {
      setPurchaseResult(response);
      setIsConfirmOpen(false);
      toast.success(response.message || "AI service purchased");
      onBuy?.();
    },
    onError: (error) => {
      const message = getPaymentErrorMessage(error);
      toast.error(message);

      if (isInsufficientBalanceError(error)) {
        navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.WALLET}`);
      }
    },
  });

  if (isExpert) {
    return <ExpertNotice />;
  }

  return (
    <>
      <Card className="border-emerald-600/40">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-zinc-950">
            Ready to buy this service?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{summary}</p>
          <div className="rounded-lg border bg-white p-3 text-sm">
            <p className="font-semibold text-zinc-900">
              Price: {formatServiceFee(service.serviceFee, service.currency)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Platform fee is 10% and is recorded on the invoice.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setIsConfirmOpen(true)}
            className="w-full bg-emerald-950 text-white hover:bg-emerald-900"
          >
            Buy Service
          </Button>
          {purchaseResult?.invoice ? (
            <>
              <InvoiceSummary invoice={purchaseResult.invoice} />
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() =>
                  navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.MYAISERVICES}`)
                }
              >
                Go to My Services
              </Button>
            </>
          ) : null}
        </CardContent>
      </Card>

      <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm purchase</DialogTitle>
            <DialogDescription>
              This payment will be deducted from your wallet and the service
              files will be unlocked immediately after success.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-lg border bg-muted/40 p-4 text-sm">
            <p className="font-semibold text-foreground">
              {service.serviceName}
            </p>
            <p className="mt-1 text-muted-foreground">
              {formatServiceFee(service.serviceFee, service.currency)}
            </p>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={purchaseMutation.isPending}
              onClick={() => purchaseMutation.mutate(service.serviceId)}
            >
              {purchaseMutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : null}
              Confirm and pay
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AIServiceDetailActions;

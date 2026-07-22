import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ReceiptText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import InvoiceDialog from "@/components/payments/InvoiceDialog";
import PaymentMethodDialog from "@/components/payments/PaymentMethodDialog";
import SepayPaymentDialog from "@/components/payments/SepayPaymentDialog";
import ExpertNotice from "@/components/ai-services/AIServiceDetail/ExpertNotice";
import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { myPurchasedAIServicesQueryKey } from "@/hooks/useMyPurchasedAIServices";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatServiceFee } from "@/lib/aiServiceFormat";
import { ROUTES } from "@/models/routePath";
import { aiServiceApi } from "@/services/aiServiceApi";
import { invoiceApi } from "@/services/invoiceApi";
import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { AIService } from "@/types/aiService.type";
import type {
  InvoiceResponse,
  PaymentMethod,
  PurchaseResponse,
  SepayPurchasePaymentResponse,
} from "@/types/payment.type";
import {
  getPaymentErrorMessage,
  isInsufficientBalanceError,
} from "@/utils/paymentError";

type AIServiceDetailActionsProps = {
  service: AIService;
  isExpert: boolean;
  isPurchased?: boolean;
  isPurchaseStatusLoading?: boolean;
  onBuy?: () => void;
};

async function findIssuedServiceInvoice(
  paymentTransactionId?: number | null,
): Promise<InvoiceResponse | null> {
  if (!paymentTransactionId) return null;

  try {
    const invoices = await invoiceApi.getMyInvoices("SERVICE_ORDER");

    return (
      invoices.find(
        (invoice) => invoice.paymentTransactionId === paymentTransactionId,
      ) ?? null
    );
  } catch {
    return null;
  }
}

function AIServiceDetailActions({
  isExpert,
  isPurchaseStatusLoading = false,
  isPurchased = false,
  onBuy,
  service,
}: AIServiceDetailActionsProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [purchaseResult, setPurchaseResult] = useState<PurchaseResponse | null>(
    null,
  );
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [sepayPayment, setSepayPayment] =
    useState<SepayPurchasePaymentResponse | null>(null);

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
    onSuccess: async (response) => {
      const issuedInvoice =
        response.invoice ??
        (await findIssuedServiceInvoice(response.paymentTransactionId));

      setPurchaseResult({
        ...response,
        invoice: issuedInvoice,
      });
      setIsInvoiceOpen(Boolean(issuedInvoice));
      setIsPaymentOpen(false);
      setSepayPayment(null);
      void queryClient.invalidateQueries({
        queryKey: myPurchasedAIServicesQueryKey,
      });
      void queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all });
      toast.success(response.message || "Đã mua dịch vụ AI");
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

  const sepayPurchaseMutation = useMutation<
    SepayPurchasePaymentResponse,
    ApiError,
    number
  >({
    mutationFn: paymentApi.createSepayAIServicePayment,
    onSuccess: (response) => {
      setSepayPayment(response);
      setIsPaymentOpen(false);
      toast.success("Đã tạo thanh toán dịch vụ AI qua SePay");
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const handlePaymentMethod = (method: PaymentMethod) => {
    if (method === "SEPAY") {
      sepayPurchaseMutation.mutate(service.serviceId);
      return;
    }

    setSepayPayment(null);
    purchaseMutation.mutate(service.serviceId);
  };

  if (isExpert) {
    return <ExpertNotice />;
  }

  if (isPurchased && !purchaseResult) {
    return (
      <Card className="border-emerald-200 bg-emerald-50">
        <CardContent className="space-y-4 p-5">
          <div>
            <p className="font-semibold text-emerald-800">
              Bạn đã sở hữu dịch vụ này
            </p>
            <p className="mt-1 text-sm text-emerald-700">
              Mở Dịch vụ của tôi để xem chi tiết và tải các tệp sản phẩm.
            </p>
          </div>
          <Button
            type="button"
            className="w-full"
            onClick={() =>
              navigate(ROUTES.CLIENT_PAGE + "/" + ROUTES.MYAISERVICES)
            }
          >
            Đi tới Dịch vụ của tôi
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="border-primary/30 bg-card shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground">
            Bạn sẵn sàng mua dịch vụ này?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{summary}</p>
          <div className="rounded-lg border bg-card p-3 text-sm">
            <p className="font-semibold text-foreground">
              Giá: {formatServiceFee(service.serviceFee, service.currency)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Phí nền tảng là 10% và được ghi trên hóa đơn.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setIsPaymentOpen(true)}
            className="w-full rounded-md bg-primary font-bold text-primary-foreground hover:bg-primary-dark"
            disabled={isPurchaseStatusLoading}
          >
            {isPurchaseStatusLoading ? "Đang kiểm tra dịch vụ..." : "Mua dịch vụ"}
          </Button>
          {purchaseResult ? (
            <>
              {purchaseResult.invoice ? (
                <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">Đã phát hành hóa đơn</p>
                      <p className="mt-1 text-emerald-700">
                        Khoản thanh toán mua dịch vụ của bạn đã được ghi nhận.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100"
                      onClick={() => setIsInvoiceOpen(true)}
                    >
                      <ReceiptText className="size-4" />
                      Xem hóa đơn
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                  Thanh toán đã hoàn tất. Hóa đơn sẽ xuất hiện trong mục Hóa đơn sau khi hệ thống phát hành xong.
                </div>
              )}
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() =>
                  navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.MYAISERVICES}`, {
                    state: {
                      purchasedClientServiceId:
                        purchaseResult.clientServiceId ?? null,
                    },
                  })
                }
              >
                Đi tới Dịch vụ của tôi
              </Button>
            </>
          ) : null}
        </CardContent>
      </Card>

      <SepayPaymentDialog
        open={Boolean(sepayPayment)}
        onOpenChange={(open) => {
          if (!open) setSepayPayment(null);
        }}
        payment={sepayPayment}
        title="Thanh toán dịch vụ AI qua SePay"
        itemTitle={service.serviceName}
        itemDescription={summary}
      />

      <PaymentMethodDialog
        open={isPaymentOpen}
        onOpenChange={setIsPaymentOpen}
        title="Mua dịch vụ AI"
        description="Chọn phương thức thanh toán cho dịch vụ này."
        amount={service.serviceFee}
        currency={service.currency}
        paymentSubject={service.serviceName}
        paymentDescription={summary}
        referenceLabel="Dịch vụ"
        referenceValue={service.serviceId}
        isSubmitting={purchaseMutation.isPending || sepayPurchaseMutation.isPending}
        onConfirm={handlePaymentMethod}
      />

      <InvoiceDialog
        invoice={purchaseResult?.invoice ?? null}
        open={isInvoiceOpen}
        onOpenChange={setIsInvoiceOpen}
        title="Hóa đơn dịch vụ AI"
        panelTitle="Hóa đơn dịch vụ"
        description="Xem hóa đơn được tạo cho giao dịch mua dịch vụ AI này."
      />
    </>
  );
}

export default AIServiceDetailActions;

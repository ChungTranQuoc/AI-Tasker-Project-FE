import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { SepayPaymentResponse } from "@/types/payment.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";

import SepayPaymentResponseCard from "./SepayPaymentResponseCard";

type SepayPaymentDialogProps = {
  description?: string;
  itemDescription?: string | null;
  itemTitle?: string | null;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  payment: SepayPaymentResponse | null;
  title?: string;
};

function SepayPaymentDialog({
  description = "Kiểm tra thông tin chuyển khoản SePay đã tạo trước khi tiếp tục.",
  itemDescription,
  itemTitle,
  onOpenChange,
  open,
  payment,
  title = "Thanh toán SePay",
}: SepayPaymentDialogProps) {
  const queryClient = useQueryClient();
  const cancelPaymentMutation = useMutation<void, ApiError, string>({
    mutationFn: paymentApi.cancelSepayPayment,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["wallet", "transactions", "my"],
      });
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (
      !nextOpen &&
      payment?.paymentCode &&
      payment.paymentStatus?.toUpperCase() === "PENDING"
    ) {
      cancelPaymentMutation.mutate(payment.paymentCode);
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="grid max-h-[92vh] !w-[min(820px,calc(100vw-2rem))] !max-w-none grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto p-6">
          {payment ? (
            <SepayPaymentResponseCard
              payment={payment}
              title={title}
              itemTitle={itemTitle}
              itemDescription={itemDescription}
            />
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default SepayPaymentDialog;

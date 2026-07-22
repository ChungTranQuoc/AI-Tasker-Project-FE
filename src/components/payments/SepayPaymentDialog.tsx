import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { SepayPaymentResponse } from "@/types/payment.type";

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
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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

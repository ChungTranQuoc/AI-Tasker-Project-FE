import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { InvoiceResponse } from "@/types/payment.type";

import InvoicePanel from "./InvoicePanel";

type InvoiceDialogProps = {
  invoice: InvoiceResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
};

const InvoiceDialog = ({
  invoice,
  open,
  onOpenChange,
  title = "Invoice details",
}: InvoiceDialogProps) => {
  if (!invoice) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Review payment method, status, and amount breakdown.
          </DialogDescription>
        </DialogHeader>

        <InvoicePanel invoice={invoice} title="Payment invoice" />
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceDialog;

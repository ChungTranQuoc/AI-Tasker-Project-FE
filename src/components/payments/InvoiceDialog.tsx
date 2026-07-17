import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import type { InvoiceResponse } from "@/types/payment.type";

import InvoicePanel from "./InvoicePanel";

type InvoiceDialogProps = {
  description?: string;
  invoice: InvoiceResponse | null;
  isLoading?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  panelTitle?: string;
  title?: string;
};

const InvoiceDialog = ({
  description = "Review payment method, status, and amount breakdown.",
  invoice,
  isLoading = false,
  open,
  onOpenChange,
  panelTitle = "Payment invoice",
  title = "Invoice details",
}: InvoiceDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid max-h-[92vh] !w-[min(920px,calc(100vw-2rem))] !max-w-none grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex min-h-56 items-center justify-center gap-2 text-muted-foreground">
              <Spinner />
              Loading invoice...
            </div>
          ) : invoice ? (
            <InvoicePanel invoice={invoice} title={panelTitle} />
          ) : (
            <div className="rounded-lg border border-dashed bg-muted/30 p-8 text-center text-sm text-muted-foreground">
              Invoice data is not available yet.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceDialog;

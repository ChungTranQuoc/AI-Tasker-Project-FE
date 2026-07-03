import { useState } from "react";
import { FileArchive, FileText, ReceiptText } from "lucide-react";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import InvoiceDialog from "@/components/payments/InvoiceDialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ClientServiceResponse } from "@/types/aiService.type";

import {
  formatDate,
  getPurchasedDescription,
  getPurchasedInstructionFile,
  getPurchasedProductFile,
  getPurchasedServiceFileId,
  getPurchasedServiceType,
  getPurchasedVideoDemo,
} from "../../utils";
import DetailMeta from "../shared/DetailMeta";
import ServiceFileDownloadButton from "../shared/ServiceFileDownloadButton";

type PurchasedServiceDetailDialogProps = {
  item: ClientServiceResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const PurchasedServiceDetailDialog = ({
  item,
  open,
  onOpenChange,
}: PurchasedServiceDetailDialogProps) => {
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  if (!item) return null;

  const description = getPurchasedDescription(item);
  const invoice = item.invoice ?? null;
  const instructionFile = getPurchasedInstructionFile(item);
  const productFile = getPurchasedProductFile(item);
  const serviceFileId = getPurchasedServiceFileId(item);
  const serviceType = getPurchasedServiceType(item);
  const videoDemo = getPurchasedVideoDemo(item);
  const purchasedAt = item.receivedAt ?? item.createdAt ?? null;
  const hasVersion = item.version != null;
  const hasMeta = Boolean(serviceType || hasVersion || invoice);
  const hasInstructionFile = Boolean(instructionFile?.trim());
  const hasProductFile = Boolean(productFile?.trim());
  const hasVideoDemo = Boolean(videoDemo?.trim());
  const hasAnyFile = hasInstructionFile || hasProductFile || hasVideoDemo;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{item.serviceName}</DialogTitle>
            {purchasedAt && (
              <DialogDescription>
                Purchased {formatDate(purchasedAt)}
              </DialogDescription>
            )}
          </DialogHeader>

          <div className="space-y-4">
            {hasMeta && (
              <div className="grid gap-3 sm:grid-cols-3">
                {serviceType && <DetailMeta label="Type" value={serviceType} />}
                {hasVersion && (
                  <DetailMeta label="Version" value={"v" + item.version} />
                )}
                {invoice && (
                  <Button
                    type="button"
                    variant="outline"
                    className="h-auto min-h-[82px] flex-col items-start justify-center rounded-lg p-3 text-left"
                    onClick={() => setIsInvoiceOpen(true)}
                  >
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
                      <ReceiptText className="size-3.5" />
                      Invoice
                    </span>
                    <span className="mt-1 max-w-full truncate text-sm font-semibold text-foreground">
                      {invoice.invoiceCode || "#" + invoice.invoiceId}
                    </span>
                  </Button>
                )}
              </div>
            )}

            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-sm font-semibold text-foreground">
                Description
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description || "No description provided."}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">
                Product files
              </p>
              {hasAnyFile ? (
                <div className="grid gap-2 sm:grid-cols-3">
                  {hasInstructionFile && (
                    <ServiceFileDownloadButton
                      fallbackHref={instructionFile}
                      icon={FileText}
                      kind="instruction"
                      label="Instruction file"
                      serviceFileId={serviceFileId}
                      serviceId={item.serviceId}
                      className="w-full"
                    />
                  )}
                  {hasProductFile && (
                    <ServiceFileDownloadButton
                      fallbackHref={productFile}
                      icon={FileArchive}
                      kind="product"
                      label="Product file"
                      serviceFileId={serviceFileId}
                      serviceId={item.serviceId}
                      className="w-full"
                    />
                  )}
                  {hasVideoDemo && (
                    <AIServiceVideoDemoButton
                      allowExternalOpen={false}
                      videoDemo={videoDemo ?? undefined}
                      className="w-full border border-border bg-background text-foreground hover:bg-muted"
                    />
                  )}
                </div>
              ) : (
                <p className="rounded-md border border-dashed border-border bg-muted/30 p-4 text-sm text-muted-foreground">
                  No product files were returned by the API.
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <InvoiceDialog
        invoice={invoice}
        open={isInvoiceOpen}
        onOpenChange={setIsInvoiceOpen}
      />
    </>
  );
};

export default PurchasedServiceDetailDialog;

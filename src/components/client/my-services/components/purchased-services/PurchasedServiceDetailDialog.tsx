import { FileArchive, FileText, PlayCircle } from "lucide-react";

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
  getPurchasedServiceType,
  getPurchasedVideoDemo,
} from "../../utils";
import DetailMeta from "../shared/DetailMeta";
import DownloadButton from "../shared/DownloadButton";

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
  if (!item) return null;

  const description = getPurchasedDescription(item);
  const instructionFile = getPurchasedInstructionFile(item);
  const productFile = getPurchasedProductFile(item);
  const serviceType = getPurchasedServiceType(item);
  const videoDemo = getPurchasedVideoDemo(item);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{item.serviceName}</DialogTitle>
          <DialogDescription>
            Purchased {formatDate(item.receivedAt ?? item.createdAt)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <DetailMeta label="Type" value={serviceType} />
            <DetailMeta
              label="Invoice"
              value={item.invoiceId ? "#" + item.invoiceId : null}
            />
            <DetailMeta
              label="Version"
              value={item.version ? "v" + item.version : null}
            />
          </div>

          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-sm font-semibold text-foreground">Description</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description || "No description provided."}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">
              Product files
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <DownloadButton
                href={instructionFile}
                icon={FileText}
                label="Instruction file"
                className="w-full"
              />
              <DownloadButton
                href={productFile}
                icon={FileArchive}
                label="Product file"
                className="w-full"
              />
              <DownloadButton
                href={videoDemo}
                icon={PlayCircle}
                label="Video demo"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PurchasedServiceDetailDialog;

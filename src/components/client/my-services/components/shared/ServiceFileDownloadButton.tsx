import { useState } from "react";
import { Loader2, type LucideIcon } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { aiServiceApi } from "@/services/aiServiceApi";

type ServiceFileDownloadButtonProps = {
  className?: string;
  fallbackHref?: string | null;
  icon: LucideIcon;
  kind: "instruction" | "product";
  label: string;
  serviceFileId?: number | null;
  serviceId?: number | null;
};

const saveBlob = (blob: Blob, fileName: string) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => window.URL.revokeObjectURL(url), 0);
};

const ServiceFileDownloadButton = ({
  className,
  fallbackHref,
  icon: Icon,
  kind,
  label,
  serviceFileId,
  serviceId,
}: ServiceFileDownloadButtonProps) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const hasFilePath = Boolean(fallbackHref?.trim());

  const handleDownload = async () => {
    if (!serviceId || !serviceFileId) {
      toast.error("This file is missing download metadata");
      return;
    }

    try {
      setIsDownloading(true);
      const download = await aiServiceApi.downloadServiceFile({
        serviceId,
        serviceFileId,
        kind,
      });

      saveBlob(download.blob, download.fileName || label);
    } catch {
      toast.error("Could not download service file");
    } finally {
      setIsDownloading(false);
    }
  };

  if (!hasFilePath) {
    return null;
  }

  return (
    <Button
      type="button"
      variant="outline"
      className={cn("min-w-0 justify-start", className)}
      disabled={isDownloading}
      onClick={handleDownload}
      title={label}
    >
      {isDownloading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Icon className="size-4" />
      )}
      <span className="truncate">{label}</span>
    </Button>
  );
};

export default ServiceFileDownloadButton;

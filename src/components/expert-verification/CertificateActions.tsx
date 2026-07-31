import { Download, Eye } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import {
  downloadExpertCertificate,
  resolveExpertCertificateUrl,
} from "@/utils/expertCertificate";

type CertificateActionsProps = {
  certificateUrl: string;
  className?: string;
  fileName?: string;
};

function CertificateActions({
  certificateUrl,
  className,
  fileName,
}: CertificateActionsProps) {
  const [pendingAction, setPendingAction] = useState<"view" | "download" | null>(
    null,
  );

  const handleView = async () => {
    const previewWindow = window.open("about:blank", "_blank");

    try {
      setPendingAction("view");
      const resolvedUrl = await resolveExpertCertificateUrl(certificateUrl);

      if (!previewWindow) {
        toast.error("Trình duyệt đang chặn cửa sổ xem chứng chỉ");
        return;
      }

      previewWindow.opener = null;
      previewWindow.location.href = resolvedUrl;
    } catch (error) {
      previewWindow?.close();
      toast.error(error instanceof Error ? error.message : "Không thể mở chứng chỉ");
    } finally {
      setPendingAction(null);
    }
  };

  const handleDownload = async () => {
    try {
      setPendingAction("download");
      await downloadExpertCertificate(certificateUrl, fileName);
      toast.success("Đã tải chứng chỉ");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Không thể tải chứng chỉ");
    } finally {
      setPendingAction(null);
    }
  };

  return (
    <div className={cn("grid grid-cols-2 gap-2", className)}>
      <Button
        type="button"
        variant="outline"
        disabled={pendingAction !== null}
        onClick={handleView}
      >
        {pendingAction === "view" ? <Spinner /> : <Eye className="size-4" />}
        Xem
      </Button>
      <Button
        type="button"
        variant="outline"
        disabled={pendingAction !== null}
        onClick={handleDownload}
      >
        {pendingAction === "download" ? (
          <Spinner />
        ) : (
          <Download className="size-4" />
        )}
        Tải xuống
      </Button>
    </div>
  );
}

export default CertificateActions;

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import { formatDate } from "@/components/projects/workspace/workspaceHelpers";
import { cn } from "@/lib/utils";
import { projectApi } from "@/services/projectApi";
import type { ProjectDeliverable, ProjectServiceFile } from "@/types/project.type";

const getFallbackFileName = (fileUrl?: string | null) => {
  if (!fileUrl) return "Deliverable file";

  const filename = fileUrl.substring(fileUrl.lastIndexOf("/") + 1);
  const separatorIndex = filename.indexOf("_");

  if (separatorIndex >= 0 && separatorIndex + 1 < filename.length) {
    return filename.substring(separatorIndex + 1);
  }

  return filename || "Deliverable file";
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

const FileDownloadButton = ({
  projectId,
  file,
}: {
  projectId: number;
  file: ProjectServiceFile;
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const fileName = file.fileName || getFallbackFileName(file.productFile);

  if (!file.serviceFileId) {
    return null;
  }

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const download = await projectApi.downloadProjectDeliverableFile({
        projectId,
        serviceFileId: file.serviceFileId,
      });

      saveBlob(download.blob, download.fileName || fileName);
    } catch {
      toast.error("Could not download deliverable file");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="max-w-full rounded-md"
      disabled={isDownloading}
      title={fileName}
      aria-label={`Download ${fileName}`}
      onClick={handleDownload}
    >
      {isDownloading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Download className="size-4" />
      )}
      <span className="max-w-[11rem] truncate sm:max-w-52">{fileName}</span>
    </Button>
  );
};

const DeliverableItem = ({
  projectId,
  deliverable,
  compact = false,
}: {
  projectId: number;
  deliverable: ProjectDeliverable;
  compact?: boolean;
}) => {
  const files = deliverable.files ?? [];

  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-background p-4",
        compact && "mt-3 bg-muted/35",
      )}
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(180px,auto)] md:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{stepLabels[deliverable.step]}</Badge>
            <Badge variant="outline">v{deliverable.version}</Badge>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Submitted: {formatDate(deliverable.submittedAt)}
          </p>
          {deliverable.reviewedAt && (
            <p className="mt-1 text-xs text-muted-foreground">
              Reviewed: {formatDate(deliverable.reviewedAt)}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-wrap gap-2 md:justify-end">
          {files.length > 0 ? (
            files.map((file) => (
              <FileDownloadButton
                key={file.serviceFileId}
                projectId={projectId}
                file={file}
              />
            ))
          ) : (
            <span className="text-xs text-muted-foreground">
              No file attached
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeliverableItem;

import { Download, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import {
  formatDate,
  getFileUrl,
} from "@/components/projects/workspace/workspaceHelpers";
import { cn } from "@/lib/utils";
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

const FileDownloadButton = ({ file }: { file: ProjectServiceFile }) => {
  const href = getFileUrl(file.productFile);
  const fileName = file.fileName || getFallbackFileName(file.productFile);

  if (!href) {
    return null;
  }

  return (
    <Button asChild type="button" variant="outline" size="sm" className="max-w-full">
      <a href={href} target="_blank" rel="noreferrer" title={fileName}>
        <Download className="size-4" />
        <span className="max-w-40 truncate">{fileName}</span>
        <ExternalLink className="size-3" />
      </a>
    </Button>
  );
};

const DeliverableItem = ({
  deliverable,
  compact = false,
}: {
  deliverable: ProjectDeliverable;
  compact?: boolean;
}) => {
  const files = deliverable.files ?? [];

  return (
    <div className={cn("rounded-lg border bg-background p-4", compact && "mt-3")}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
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

        <div className="flex flex-wrap gap-2">
          {files.length > 0 ? (
            files.map((file) => (
              <FileDownloadButton
                key={file.serviceFileId}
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

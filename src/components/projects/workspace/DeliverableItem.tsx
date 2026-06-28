import { Download, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import {
  formatDate,
  getFileUrl,
} from "@/components/projects/workspace/workspaceHelpers";
import { cn } from "@/lib/utils";
import type { ProjectDeliverable } from "@/types/project.type";

const FileDownloadButton = ({ fileUrl }: { fileUrl?: string | null }) => {
  const href = getFileUrl(fileUrl);

  if (!href) {
    return null;
  }

  return (
    <Button asChild type="button" variant="outline" size="sm">
      <a href={href} target="_blank" rel="noreferrer">
        <Download className="size-4" />
        Download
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
                fileUrl={file.productFile}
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

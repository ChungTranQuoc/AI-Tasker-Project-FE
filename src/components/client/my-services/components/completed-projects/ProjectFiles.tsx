import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { projectApi } from "@/services/projectApi";
import type { MilestoneStep, ProjectDeliverable } from "@/types/project.type";

type ProjectFilesProps = {
  deliverables: ProjectDeliverable[];
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
  projectId?: number | null;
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

const stepOrder: Record<MilestoneStep, number> = {
  DOCUMENT: 1,
  SOURCE_CODE: 2,
  FINAL_CONFIRMATION: 3,
};

const ProjectFiles = ({
  deliverables,
  isError,
  isLoading,
  onRetry,
  projectId,
}: ProjectFilesProps) => {
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const files = deliverables
    .flatMap((deliverable) =>
      (deliverable.files ?? [])
        .filter((file) => Boolean(file.productFile) && Boolean(file.serviceFileId))
        .map((file) => ({
          key:
            String(deliverable.deliverableId) +
            "-" +
            String(file.serviceFileId),
          label: stepLabels[deliverable.step] + " v" + deliverable.version,
          serviceFileId: file.serviceFileId,
          step: deliverable.step,
          submittedAt: deliverable.submittedAt ?? "",
          version: deliverable.version ?? 0,
        })),
    )
    .sort((left, right) => {
      const stepDiff = stepOrder[left.step] - stepOrder[right.step];

      if (stepDiff !== 0) return stepDiff;

      const versionDiff = left.version - right.version;

      if (versionDiff !== 0) return versionDiff;

      return left.submittedAt.localeCompare(right.submittedAt);
    });

  const handleDownload = async (file: (typeof files)[number]) => {
    if (!projectId) return;

    try {
      setDownloadingKey(file.key);
      const download = await projectApi.downloadProjectDeliverableFile({
        projectId,
        serviceFileId: file.serviceFileId,
      });

      saveBlob(download.blob, download.fileName || file.label);
    } catch {
      toast.error("Could not download project file");
    } finally {
      setDownloadingKey(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Loading project files...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-red-700">Could not load project files.</p>
        <Button type="button" variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  }

  if (!files.length) {
    return (
      <p className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
        No product files are attached to this completed project yet.
      </p>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {files.map((file) => (
        <Button
          key={file.key}
          type="button"
          variant="outline"
          className="w-full justify-start rounded-md"
          disabled={!projectId || downloadingKey === file.key}
          onClick={() => void handleDownload(file)}
        >
          {downloadingKey === file.key ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
          <span className="truncate">{file.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default ProjectFiles;

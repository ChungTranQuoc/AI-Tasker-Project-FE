import { Download } from "lucide-react";

import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectDeliverable } from "@/types/project.type";

import DownloadButton from "../shared/DownloadButton";

type ProjectFilesProps = {
  deliverables: ProjectDeliverable[];
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
};

const ProjectFiles = ({
  deliverables,
  isError,
  isLoading,
  onRetry,
}: ProjectFilesProps) => {
  const files = deliverables.flatMap((deliverable) =>
    (deliverable.files ?? [])
      .filter((file) => Boolean(file.productFile))
      .map((file) => ({
        href: file.productFile,
        key: String(deliverable.deliverableId) + "-" + String(file.serviceFileId),
        label: stepLabels[deliverable.step] + " v" + deliverable.version,
      })),
  );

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
        <DownloadButton
          key={file.key}
          href={file.href}
          icon={Download}
          label={file.label}
          className="w-full"
        />
      ))}
    </div>
  );
};

export default ProjectFiles;

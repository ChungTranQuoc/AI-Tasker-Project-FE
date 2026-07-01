import { Eye } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type {
  ProjectCard as ProjectCardType,
  ProjectDeliverable,
} from "@/types/project.type";

import { formatDate, formatMoney, formatStatus } from "../../utils";
import DetailMeta from "../shared/DetailMeta";
import ProjectFiles from "./ProjectFiles";

type CompletedProjectCardProps = {
  deliverables: ProjectDeliverable[];
  isDeliverablesError: boolean;
  isDeliverablesLoading: boolean;
  onOpenWorkspace: () => void;
  onRetryDeliverables: () => void;
  project: ProjectCardType;
};

const CompletedProjectCard = ({
  deliverables,
  isDeliverablesError,
  isDeliverablesLoading,
  onOpenWorkspace,
  onRetryDeliverables,
  project,
}: CompletedProjectCardProps) => (
  <article className="rounded-lg border border-blue-100 bg-white p-5 shadow-md shadow-blue-950/5">
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-lg font-bold text-foreground">
              {project.title}
            </h2>
            <Badge className="border-emerald-200 bg-emerald-100 text-emerald-700">
              Completed
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Completed {formatDate(project.completedAt ?? project.updateAt)}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onOpenWorkspace}
          disabled={!project.projectId}
        >
          <Eye className="size-4" />
          Open workspace
        </Button>
      </div>

      <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
        {project.description || project.expectedOutput || "No project description"}
      </p>

      <div className="grid gap-3 border-t pt-4 text-sm sm:grid-cols-3">
        <DetailMeta label="Expert" value={project.expertName} />
        <DetailMeta label="Budget" value={formatMoney(project.budget)} />
        <DetailMeta
          label="Status"
          value={formatStatus(project.workflowStatus ?? project.projectStatus)}
        />
      </div>

      <div className="space-y-3 border-t pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">
            Delivered files
          </p>
          <Badge variant="outline">
            {deliverables.length} deliverable
            {deliverables.length === 1 ? "" : "s"}
          </Badge>
        </div>
        <ProjectFiles
          deliverables={deliverables}
          isError={isDeliverablesError}
          isLoading={isDeliverablesLoading}
          onRetry={onRetryDeliverables}
        />
      </div>
    </div>
  </article>
);

export default CompletedProjectCard;

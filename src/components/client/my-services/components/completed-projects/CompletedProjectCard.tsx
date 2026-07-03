import { CalendarCheck2, Eye, UserRound, WalletCards } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  ProjectCard as ProjectCardType,
  ProjectDeliverable,
} from "@/types/project.type";

import { formatDate, formatMoney, formatStatus } from "../../utils";
import ProjectFiles from "./ProjectFiles";

type CompletedProjectCardProps = {
  deliverables: ProjectDeliverable[];
  isDeliverablesError: boolean;
  isDeliverablesLoading: boolean;
  isHighlighted?: boolean;
  onOpenWorkspace: () => void;
  onRetryDeliverables: () => void;
  project: ProjectCardType;
};

const CompletedProjectCard = ({
  deliverables,
  isDeliverablesError,
  isDeliverablesLoading,
  isHighlighted,
  onOpenWorkspace,
  onRetryDeliverables,
  project,
}: CompletedProjectCardProps) => (
  <article
    id={project.projectId ? "completed-project-" + project.projectId : undefined}
    className={cn(
      "flex min-h-full flex-col rounded-md border bg-card p-4 shadow-sm transition-colors",
      isHighlighted ? "border-primary ring-2 ring-primary/15" : "border-border",
    )}
  >
    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate text-base font-extrabold text-foreground">
            {project.title}
          </h2>
          <Badge className="border-emerald-200 bg-emerald-100 text-emerald-700">
            Completed
          </Badge>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-5 text-muted-foreground">
          {project.description || project.expectedOutput || "No project description"}
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        className="rounded-md"
        onClick={onOpenWorkspace}
        disabled={!project.projectId}
      >
        <Eye className="size-4" />
        Workspace
      </Button>
    </div>

    <div className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
      <div className="min-w-0 rounded-md border border-border bg-muted/30 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
          <UserRound className="size-3.5" />
          Expert
        </p>
        <p className="mt-1 truncate font-bold text-foreground">
          {project.expertName || "N/A"}
        </p>
      </div>
      <div className="min-w-0 rounded-md border border-border bg-muted/30 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
          <WalletCards className="size-3.5" />
          Budget
        </p>
        <p className="mt-1 truncate font-bold text-foreground">
          {formatMoney(project.budget)}
        </p>
      </div>
      <div className="min-w-0 rounded-md border border-border bg-muted/30 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
          <CalendarCheck2 className="size-3.5" />
          Completed
        </p>
        <p className="mt-1 truncate font-bold text-foreground">
          {formatDate(project.completedAt ?? project.updateAt)}
        </p>
      </div>
    </div>

    <div className="mt-4 flex flex-wrap items-center gap-2">
      <Badge variant="outline">
        {formatStatus(project.workflowStatus ?? project.projectStatus)}
      </Badge>
      <Badge variant="outline">
        {deliverables.length} deliverable
        {deliverables.length === 1 ? "" : "s"}
      </Badge>
    </div>

    <div className="mt-auto space-y-3 border-t border-border pt-4">
      <p className="text-sm font-bold text-foreground">Delivered files</p>
      <ProjectFiles
        projectId={project.projectId}
        deliverables={deliverables}
        isError={isDeliverablesError}
        isLoading={isDeliverablesLoading}
        onRetry={onRetryDeliverables}
      />
    </div>
  </article>
);

export default CompletedProjectCard;

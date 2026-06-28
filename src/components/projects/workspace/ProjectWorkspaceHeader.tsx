import { ArrowLeft, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  milestoneStatusStyles,
} from "@/components/projects/workspace/workspaceConstants";
import { formatStatus } from "@/components/projects/workspace/workspaceHelpers";
import { cn } from "@/lib/utils";
import type { ProjectCard } from "@/types/project.type";

type ProjectWorkspaceHeaderProps = {
  project: ProjectCard | null;
  projectId: number;
  role: "CLIENT" | "EXPERT";
  milestoneStatus?: string | null;
  isRefreshing: boolean;
  onBack: () => void;
  onRefresh: () => void;
};

const ProjectWorkspaceHeader = ({
  project,
  projectId,
  role,
  milestoneStatus,
  isRefreshing,
  onBack,
  onRefresh,
}: ProjectWorkspaceHeaderProps) => (
  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div className="min-w-0">
      <Button type="button" variant="ghost" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Projects
      </Button>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge variant="outline">
          {role === "CLIENT" ? "Client" : "Expert"} Workspace
        </Badge>
        {milestoneStatus && (
          <Badge
            className={cn(
              "border",
              milestoneStatusStyles[milestoneStatus] ??
                "border-border bg-muted text-muted-foreground",
            )}
          >
            {formatStatus(milestoneStatus)}
          </Badge>
        )}
      </div>

      <h1 className="mt-3 truncate text-3xl font-bold text-foreground">
        {project?.title ?? `Project #${projectId}`}
      </h1>
      {project?.description && (
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
      )}
    </div>

    <Button
      type="button"
      variant="outline"
      onClick={onRefresh}
      disabled={isRefreshing}
    >
      <RotateCcw className={cn("size-4", isRefreshing && "animate-spin")} />
      Refresh
    </Button>
  </div>
);

export default ProjectWorkspaceHeader;

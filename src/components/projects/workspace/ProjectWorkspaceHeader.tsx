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
  <div className="flex flex-col gap-3 border-b border-border pb-4 md:flex-row md:items-center md:justify-between">
    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <Button type="button" variant="outline" className="rounded-md" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Dự án
      </Button>

      <div className="min-w-0">
        <h1 className="truncate text-xl font-extrabold text-foreground md:text-2xl">
          {project?.title ?? `Dự án #${projectId}`}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            {role === "CLIENT" ? "Khách hàng" : "Chuyên gia"} Không gian làm việc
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
      </div>
    </div>

    <Button
      type="button"
      variant="outline"
      className="self-start rounded-md font-bold md:self-auto"
      onClick={onRefresh}
      disabled={isRefreshing}
    >
      <RotateCcw className={cn("size-4", isRefreshing && "animate-spin")} />
      Làm mới
    </Button>
  </div>
);

export default ProjectWorkspaceHeader;

import {
  CalendarCheck2,
  Check,
  Eye,
  Loader2,
  Star,
  UserRound,
  WalletCards,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ClientProjectRatingDialog from "@/components/ratings/ClientProjectRatingDialog";
import { useMyClientProjectRating } from "@/hooks/useClientProjectRating";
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
}: CompletedProjectCardProps) => {
  const status = project.workflowStatus ?? project.projectStatus;
  const isClosed = status === "CANCELED";
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const projectRatingQuery = useMyClientProjectRating(project.projectId);
  const isReviewed = Boolean(projectRatingQuery.data?.ratingId);

  return (
  <article
    id={project.projectId ? "completed-project-" + project.projectId : undefined}
    className={cn(
      "flex min-h-full flex-col rounded-md border bg-card p-4 shadow-sm transition-colors",
      isHighlighted ? "border-primary ring-2 ring-primary/15" : "border-border",
      isClosed && "bg-amber-50/40",
    )}
  >
    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate text-base font-extrabold text-foreground">
            {project.title}
          </h2>
          <Badge
            className={
              isClosed
                ? "border-amber-200 bg-amber-100 text-amber-800"
                : "border-emerald-200 bg-emerald-100 text-emerald-700"
            }
          >
            {isClosed ? "Đã đóng" : "Đã hoàn thành"}
          </Badge>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-5 text-muted-foreground">
          {project.description || project.expectedOutput || "Không có mô tả dự án"}
        </p>
      </div>

      <div className="grid shrink-0 gap-2 sm:w-36">
        <Button
          type="button"
          variant="outline"
          className="w-full rounded-md"
          onClick={onOpenWorkspace}
          disabled={!project.projectId}
        >
          <Eye className="size-4" />
          Không gian làm việc
        </Button>

        {!isClosed && project.projectId ? (
          <Button
            type="button"
            variant="outline"
            className="w-full rounded-md border-primary/30 font-bold text-primary hover:bg-primary/5 hover:text-primary"
            disabled={projectRatingQuery.isLoading || isReviewed}
            onClick={() => setIsReviewOpen(true)}
          >
            {projectRatingQuery.isLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : isReviewed ? (
              <Check className="size-4" />
            ) : (
              <Star className="size-4" />
            )}
            {isReviewed ? "Đã duyệt" : "Đánh giá chuyên gia"}
          </Button>
        ) : null}
      </div>
    </div>

    <div className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
      <div className="min-w-0 rounded-md border border-border bg-muted/30 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
          <UserRound className="size-3.5" />
          Chuyên gia
        </p>
        <p className="mt-1 truncate font-bold text-foreground">
          {project.expertName || "Không có"}
        </p>
      </div>
      <div className="min-w-0 rounded-md border border-border bg-muted/30 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
          <WalletCards className="size-3.5" />
          Ngân sách
        </p>
        <p className="mt-1 truncate font-bold text-foreground">
          {formatMoney(project.budget)}
        </p>
      </div>
      <div className="min-w-0 rounded-md border border-border bg-muted/30 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
          <CalendarCheck2 className="size-3.5" />
          {isClosed ? "Đã đóng" : "Đã hoàn thành"}
        </p>
        <p className="mt-1 truncate font-bold text-foreground">
          {formatDate(project.completedAt ?? project.updateAt)}
        </p>
      </div>
    </div>

    <div className="mt-4 flex flex-wrap items-center gap-2">
      <Badge variant="outline">
        {formatStatus(status)}
      </Badge>
      <Badge variant="outline">
        {deliverables.length} sản phẩm bàn giao
        {deliverables.length === 1 ? "" : ""}
      </Badge>
    </div>

    <div className="mt-auto space-y-3 border-t border-border pt-4">
      <p className="text-sm font-bold text-foreground">Tệp đã bàn giao</p>
      <ProjectFiles
        projectId={project.projectId}
        deliverables={deliverables}
        isError={isDeliverablesError}
        isLoading={isDeliverablesLoading}
        onRetry={onRetryDeliverables}
      />
    </div>

    {project.projectId ? (
      <ClientProjectRatingDialog
        open={isReviewOpen}
        projectId={project.projectId}
        projectTitle={project.title}
        onOpenChange={setIsReviewOpen}
      />
    ) : null}
  </article>
  );
};

export default CompletedProjectCard;

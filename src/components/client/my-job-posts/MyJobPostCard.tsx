import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  FilePenLine,
  MessageCircle,
  Pencil,
  Target,
  UsersRound,
  WandSparkles,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { formatBudget, formatDate, getText } from "@/lib/myJobPostFormat";
import { ROUTES } from "@/models/routePath";
import { useDeleteJobPost } from "@/hooks/useDeleteJobPost";
import { useJobPostApplicationSeen } from "@/hooks/useJobPostApplicationSeen";
import { useMarkJobPostApplicationNotificationsRead } from "@/hooks/useMarkJobPostApplicationNotificationsRead";
import { useUpdateJobPostStatus } from "@/hooks/useUpdateJobPostStatus";
import { toast } from "react-toastify";
import type { EditableJobPostStatus } from "@/services/updateJobPostStatusApi";
import type { MyJobPost } from "@/types/myJobPost.type";
import type { ProjectCard } from "@/types/project.type";
import { normalizeTimelineLabel } from "@/utils/timeline";

import JobPostApplicationsDialog from "./job-post-applications/JobPostApplicationsDialog";
import MyJobPostProposalRequests from "./MyJobPostProposalRequests";
import MyJobPostStatus from "./MyJobPostStatus";
import MyJobPostStatusMenu from "./MyJobPostStatusMenu";

type MyJobPostCardProps = {
  jobPost: MyJobPost;
  relatedProject?: ProjectCard | null;
};

function MyJobPostCard({ jobPost, relatedProject }: MyJobPostCardProps) {
  // State đóng/mở modal hiển thị danh sách đơn ứng cử.
  const [isApplicationsModalOpen, setIsApplicationsModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const navigate = useNavigate();
  const deleteJobPostMutation = useDeleteJobPost();
  const updateStatusMutation = useUpdateJobPostStatus();
  const applicationCount = jobPost.applicationCount ?? 0;
  const hasApplications = applicationCount > 0;
  const { markSeen, unseenCount } = useJobPostApplicationSeen(
    jobPost.jobPostId,
    applicationCount,
  );
  const markApplicationNotificationsRead =
    useMarkJobPostApplicationNotificationsRead(jobPost.jobPostId);
  const hasNewApplications = unseenCount > 0;
  const createdAt = jobPost.createdAt ?? jobPost.createAt;
  const updatedAt = jobPost.updatedAt ?? jobPost.updateAt;

  const handleOpenApplications = () => {
    markSeen();
    void markApplicationNotificationsRead().catch(() => undefined);
    setIsApplicationsModalOpen(true);
  };

  const handleEditJobPost = () => {
    navigate(
      `${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTMYJOBPOST}/${jobPost.jobPostId}/edit`,
      { state: { jobPost } },
    );
  };

  const handleUpdateStatus = (jobPostStatus: EditableJobPostStatus) => {
    updateStatusMutation.mutate(
      {
        jobPostId: jobPost.jobPostId,
        jobPostStatus,
      },
      {
        onSuccess: () => {
          toast.success(
            jobPostStatus === "OPEN"
              ? "Job post is public now"
              : "Job post status updated successfully",
          );
        },
        onError: () => {
          toast.error("Update job post status failed");
        },
      },
    );
  };

  const handleConfirmDeleteJobPost = () => {
    deleteJobPostMutation.mutate(jobPost.jobPostId, {
      onSuccess: () => {
        setIsDeleteConfirmOpen(false);
        toast.success("Job post deleted successfully");
      },
      onError: () => {
        toast.error("Delete job post failed");
      },
    });
  };

  return (
    <>
      <Card
        className={cn(
          "rounded-lg border-border bg-card p-5 shadow-sm transition-all hover:border-primary/25 hover:shadow-[0_18px_44px_rgb(7_26_61/0.1)]",
          hasNewApplications && "border-primary/35 ring-2 ring-primary/10",
        )}
      >
        {/* Nội dung card. */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0 space-y-4">
            <div className="flex min-w-0 flex-wrap items-start gap-3">
              <MyJobPostProposalRequests
                jobPostId={jobPost.jobPostId}
                count={jobPost.applicationCount ?? 0}
                onMarkSeen={markSeen}
                onReviewApplications={handleOpenApplications}
                unseenCount={unseenCount}
              />

              <h2 className="min-w-0 text-xl font-extrabold tracking-tight text-foreground md:line-clamp-2">
                {jobPost.title}
              </h2>
              <MyJobPostStatus status={jobPost.jobPostStatus} />
            </div>

            <p className="break-words text-sm leading-6 text-muted-foreground">
              {getText(jobPost.requirementDescription)}
            </p>

            {hasApplications && (
              <div className="flex flex-col gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <UsersRound className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-foreground">
                      {hasNewApplications
                        ? `${unseenCount} new expert application${unseenCount === 1 ? "" : "s"}`
                        : `${applicationCount} expert application${applicationCount === 1 ? "" : "s"} received`}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Review experts for this job post before sending an invitation.
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  className="shrink-0 rounded-md"
                  onClick={handleOpenApplications}
                >
                  Review applications
                </Button>
              </div>
            )}

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  <Target className="size-4 text-primary" />
                  Business Goal
                </p>
                <p className="mt-2 break-words text-sm leading-6 text-foreground">
                  {getText(jobPost.businessGoal)}
                </p>
              </div>

              <div className="rounded-lg border bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  <WandSparkles className="size-4 text-primary" />
                  Main Features
                </p>
                <p className="mt-2 break-words text-sm leading-6 text-foreground">
                  {getText(jobPost.mainFeatures)}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex flex-wrap gap-2">
                {jobPost.skills?.length ? (
                  jobPost.skills.map((skill) => (
                    <Badge key={skill.skillId} variant="secondary">
                      {skill.skillName || skill.skillId}
                    </Badge>
                  ))
                ) : (
                  <Badge variant="muted">No skills</Badge>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/40 p-5 text-right">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Budget
            </p>
            <p className="mt-2 text-3xl font-black text-primary">
              {formatBudget(jobPost.budgets)}
            </p>

            <p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Timeline
            </p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {normalizeTimelineLabel(jobPost.timeLine)}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t pt-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4" />
              Created: {formatDate(createdAt)}
            </span>
            {updatedAt && updatedAt !== createdAt ? (
              <span>Updated: {formatDate(updatedAt)}</span>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2 md:justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline" className="rounded-md">
                  <Pencil className="size-4" />
                  Edit
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-44">
                <MyJobPostStatusMenu
                  currentStatus={jobPost.jobPostStatus}
                  isPending={updateStatusMutation.isPending}
                  onStatusChange={handleUpdateStatus}
                />
                <DropdownMenuItem onClick={handleEditJobPost}>
                  <FilePenLine className="size-4" />
                  Edit JobPost
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Nút Comment: mở modal danh sách đơn ứng cử. */}
            <Button
              type="button"
              variant="outline"
              className="rounded-md"
              onClick={handleOpenApplications}
            >
              <MessageCircle className="size-4" />
              Applications
              {hasApplications ? (
                <Badge variant="secondary" className="ml-1">
                  {applicationCount}
                </Badge>
              ) : null}
            </Button>

            <Button
              type="button"
              variant="outline"
              className="rounded-md border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
              disabled={deleteJobPostMutation.isPending}
              onClick={() => setIsDeleteConfirmOpen(true)}
            >
              <X className="size-4" />
              {deleteJobPostMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Modal hiển thị danh sách đơn ứng cử của job post này. */}
      <JobPostApplicationsDialog
        jobPost={{
          jobPostId: jobPost.jobPostId,
          title: jobPost.title,
          requirementDescription: jobPost.requirementDescription,
          businessGoal: jobPost.businessGoal,
          mainFeatures: jobPost.mainFeatures,
          budgets: jobPost.budgets,
          timeLine: jobPost.timeLine,
          jobPostStatus: jobPost.jobPostStatus,
        }}
        relatedProject={relatedProject}
        open={isApplicationsModalOpen}
        onOpenChange={setIsApplicationsModalOpen}
      />

      <ConfirmActionDialog
        open={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        title="Delete job post?"
        description="This action will remove the job post from your list. Please confirm before continuing."
        confirmLabel="Delete"
        destructive
        isPending={deleteJobPostMutation.isPending}
        onConfirm={handleConfirmDeleteJobPost}
      />
    </>
  );
}

export default MyJobPostCard;

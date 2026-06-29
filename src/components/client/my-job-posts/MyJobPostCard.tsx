import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  FilePenLine,
  MessageCircle,
  Pencil,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatBudget, formatDate, getText } from "@/lib/myJobPostFormat";
import { ROUTES } from "@/models/routePath";
import { useUpdateJobPostStatus } from "@/hooks/useUpdateJobPostStatus";
import { toast } from "react-toastify";
import type { MyJobPost } from "@/types/myJobPost.type";
import { normalizeTimelineLabel } from "@/utils/timeline";

import JobPostApplicationsDialog from "./job-post-applications/JobPostApplicationsDialog";
import MyJobPostProposalRequests from "./MyJobPostProposalRequests";
import MyJobPostStatus from "./MyJobPostStatus";
import MyJobPostStatusMenu from "./MyJobPostStatusMenu";

type MyJobPostCardProps = {
  jobPost: MyJobPost;
};

function MyJobPostCard({ jobPost }: MyJobPostCardProps) {
  // State mo/khong modal hien thi danh sach don ung cu
  const [isApplicationsModalOpen, setIsApplicationsModalOpen] = useState(false);
  const navigate = useNavigate();
  const updateStatusMutation = useUpdateJobPostStatus();

  const handleEditJobPost = () => {
    navigate(
      `${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTMYJOBPOST}/${jobPost.jobPostId}/edit`,
      { state: { jobPost } },
    );
  };

  const handleHideJobPost = () => {
    const confirmed = window.confirm(
      "Are you sure you want to hide this job post?",
    );

    if (!confirmed) return;

    updateStatusMutation.mutate(jobPost.jobPostId, {
      onSuccess: () => {
        toast.success("Job post hidden successfully");
      },
      onError: () => {
        toast.error("Hide job post failed");
      },
    });
  };

  return (
    <>
      <Card className="rounded-lg border bg-background p-5 shadow-none">
        {/* === Noi dung card, giu nguyen === */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <MyJobPostProposalRequests
                jobPostId={jobPost.jobPostId}
                count={jobPost.applicationCount ?? 0}
              />

              <h2 className="text-xl font-bold text-foreground">
                {jobPost.title}
              </h2>
              <MyJobPostStatus status={jobPost.jobPostStatus} />
            </div>

            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {getText(jobPost.requirementDescription)}
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                  Business Goal
                </p>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-foreground">
                  {getText(jobPost.businessGoal)}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                  Main Features
                </p>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-foreground">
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
            <p className="mt-2 text-3xl font-bold text-foreground">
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
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" />
            Created: {formatDate(jobPost.createdAt)}
          </span>

          <div className="flex flex-wrap gap-2 md:justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="ghost">
                  <Pencil className="size-4" />
                  Edit
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-44">
                <MyJobPostStatusMenu
                  isPending={updateStatusMutation.isPending}
                  onHideJobPost={handleHideJobPost}
                />
                <DropdownMenuItem onClick={handleEditJobPost}>
                  <FilePenLine className="size-4" />
                  Edit JobPost
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Nut Comment: mo modal danh sach don ung cu */}
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsApplicationsModalOpen(true)}
            >
              <MessageCircle className="size-4" />
              Comment
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="text-red-600 hover:text-red-700"
            >
              <X className="size-4" />
              Delete
            </Button>
          </div>
        </div>
      </Card>

      {/* Modal hien thi danh sach don ung cu cua job post nay */}
      <JobPostApplicationsDialog
        jobPost={{
          jobPostId: jobPost.jobPostId,
          title: jobPost.title,
          requirementDescription: jobPost.requirementDescription,
          businessGoal: jobPost.businessGoal,
          mainFeatures: jobPost.mainFeatures,
          budgets: jobPost.budgets,
          timeLine: jobPost.timeLine,
        }}
        open={isApplicationsModalOpen}
        onOpenChange={setIsApplicationsModalOpen}
      />
    </>
  );
}

export default MyJobPostCard;

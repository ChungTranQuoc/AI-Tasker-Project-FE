import { CalendarDays, Send, Target, WandSparkles } from "lucide-react";

import { formatBudget } from "@/lib/myJobPostFormat";
import type { User } from "@/models/user";
import type { JobPost } from "@/types/jobpost.type";
import { normalizeTimelineLabel } from "@/utils/timeline";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

type JobPostCardProps = {
  jobPost: JobPost;
  viewerRole?: User["role"];
  canSendProposal?: boolean;
  onSendProposal?: (jobPostId: number) => void;
};

function JobPostCard({
  jobPost,
  viewerRole,
  canSendProposal = true,
  onSendProposal,
}: JobPostCardProps) {
  return (
    <Card className="overflow-hidden border-border bg-card shadow-sm transition-all hover:border-primary/25 hover:shadow-[0_18px_44px_rgb(7_26_61/0.1)]">
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 p-5">
          <div className="flex min-w-0 flex-wrap items-start gap-3">
            <h2 className="min-w-0 text-xl font-extrabold tracking-tight text-foreground md:line-clamp-2">
              {jobPost.title}
            </h2>
            {jobPost.jobPostStatus === "OPEN" && (
              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                ĐANG MỞ
              </Badge>
            )}
          </div>

          <p className="mt-3 break-words text-sm leading-6 text-muted-foreground">
            {jobPost.requirementDescription}
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-lg border bg-muted/40 p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <Target className="size-4 text-primary" />
                Mục tiêu kinh doanh
              </p>
              <p className="mt-2 break-words text-sm leading-6 text-foreground">
                {jobPost.businessGoal}
              </p>
            </div>

            <div className="rounded-lg border bg-muted/40 p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <WandSparkles className="size-4 text-primary" />
                Tính năng chính
              </p>
              <p className="mt-2 break-words text-sm leading-6 text-foreground">
                {jobPost.mainFeatures}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {jobPost.skills.map((skill) => (
              <Badge key={skill.skillId} variant="secondary">
                {skill.skillName}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between border-t bg-muted/35 p-5 lg:border-l lg:border-t-0">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Ngân sách
              </p>
              <p className="mt-2 text-2xl font-black text-primary">
                {formatBudget(jobPost.budgets)}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <CalendarDays className="size-4" />
                Thời gian
              </p>
              <p className="mt-2 text-lg font-bold text-foreground">
                {normalizeTimelineLabel(jobPost.timeLine)}
              </p>
            </div>
          </div>

          {viewerRole === "EXPERT" ? (
            <Button
              type="button"
              className="mt-5 w-full rounded-md font-bold"
              disabled={!canSendProposal}
              onClick={() => onSendProposal?.(jobPost.jobPostId)}
              title={
                canSendProposal
                  ? "Gửi đề xuất"
                  : "Cần xác minh chuyên gia"
              }
            >
              <Send className="size-4" />
              Gửi đề xuất
            </Button>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

export default JobPostCard;

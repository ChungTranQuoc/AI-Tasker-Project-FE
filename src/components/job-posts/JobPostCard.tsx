import { formatBudget } from "@/lib/myJobPostFormat";
import type { JobPost } from "@/types/jobpost.type";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import type { User } from "@/models/user";

//định nghĩa type props khi truyền vào component
type JobPostCardProps = {
  jobPost: JobPost;
  viewerRole?: User["role"];
  onViewDetail: (jobPostId: number) => void;
  onSendProposal?: (jobPostId: number) => void;
};

function JobPostCard({
  jobPost,
  viewerRole,
  onViewDetail,
  onSendProposal,
}: JobPostCardProps) {
  return (
    <Card>
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <CardTitle className="text-xl">{jobPost.title}</CardTitle>
          {jobPost.jobPostStatus === "OPEN" && (
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              OPEN
            </Badge>
          )}
        </div>
        <CardDescription className="leading-6">
          {jobPost.requirementDescription}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-xs font-semibold text-muted-foreground">
              Business Goal
            </p>
            <p className="mt-1 text-sm text-foreground">
              {jobPost.businessGoal}
            </p>
          </div>

          <div className="rounded-lg bg-muted p-4">
            <p className="text-xs font-semibold text-muted-foreground">
              Main Features
            </p>
            <p className="mt-1 text-sm text-foreground">
              {jobPost.mainFeatures}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Budget
              </p>
              <p className="mt-1 text-lg font-bold text-primary">
                {formatBudget(jobPost.budgets)}
              </p>
            </div>

            <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Timeline</p>
                <p className="mt-1 text-lg font-bold text-foreground">{jobPost.timeLine}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
          {jobPost.skills.map((skill) => (
            <Badge key={skill.skillId} variant="secondary">{skill.skillName}</Badge>
          ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="justify-end gap-3 border-t pt-5">
          <Button
          type="button"
          variant="outline"
          onClick={() => onViewDetail(jobPost.jobPostId)}
          >
            View Detail
          </Button>
          
          {viewerRole === "EXPERT" && (
            <Button
            type="button"
            onClick={() => onSendProposal?.(jobPost.jobPostId)}
            >
                send Proposal
            </Button>
          )}
      </CardFooter>
    </Card>
  );
}

export default JobPostCard;

import { Clock, Inbox } from "lucide-react";

import DeliverableItem from "@/components/projects/workspace/DeliverableItem";
import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { InfoBlock } from "@/components/projects/workspace/WorkspaceInfo";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import {
  formatDate,
  formatStatus,
} from "@/components/projects/workspace/workspaceHelpers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import type {
  ProjectDeliverable,
  ProjectMilestone,
} from "@/types/project.type";

type CurrentMilestoneCardProps = {
  isLoading: boolean;
  milestone?: ProjectMilestone;
  latestDeliverable?: ProjectDeliverable;
};

const CurrentMilestoneCard = ({
  isLoading,
  milestone,
  latestDeliverable,
}: CurrentMilestoneCardProps) => {
  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center gap-2 p-6 text-sm text-muted-foreground">
          <Spinner />
          Loading milestone...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Clock className="size-4" />
          Current Milestone
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoBlock
            label="Step"
            value={
              milestone?.currentStepTitle ??
              stepLabels[milestone?.currentStep ?? "DOCUMENT"]
            }
          />
          <InfoBlock label="Status" value={formatStatus(milestone?.status)} />
          <InfoBlock
            label="Step 1 approved"
            value={formatDate(milestone?.step1ApprovedAt)}
          />
          <InfoBlock
            label="Step 2 approved"
            value={formatDate(milestone?.step2ApprovedAt)}
          />
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold">Latest deliverable</h3>
          {latestDeliverable ? (
            <DeliverableItem deliverable={latestDeliverable} compact />
          ) : (
            <EmptyInline
              icon={Inbox}
              title="No deliverable yet"
              description="The latest submitted file will appear here."
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrentMilestoneCard;

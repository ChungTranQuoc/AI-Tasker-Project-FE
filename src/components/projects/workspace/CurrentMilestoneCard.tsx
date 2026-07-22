import { Clock, FileCheck2, Inbox } from "lucide-react";

import DeliverableItem from "@/components/projects/workspace/DeliverableItem";
import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { InfoBlock } from "@/components/projects/workspace/WorkspaceInfo";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import {
  formatDate,
  formatStatus,
} from "@/components/projects/workspace/workspaceHelpers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type {
  ProjectDeliverable,
  ProjectMilestone,
} from "@/types/project.type";

type CurrentMilestoneCardProps = {
  projectId: number;
  isLoading: boolean;
  milestone?: ProjectMilestone;
  latestDeliverable?: ProjectDeliverable;
};

const CurrentMilestoneCard = ({
  projectId,
  isLoading,
  milestone,
  latestDeliverable,
}: CurrentMilestoneCardProps) => {
  const headerLabel =
    milestone?.status === "COMPLETED"
      ? "Dự án đã hoàn thành"
      : milestone?.currentStep === "FINAL_CONFIRMATION"
        ? "Nghiệm thu cuối"
        : latestDeliverable
          ? "Bản bàn giao mới nhất"
          : "Chưa có sản phẩm bàn giao";

  if (isLoading) {
    return (
      <Card className="border-border bg-card shadow-sm">
        <CardContent className="flex items-center gap-2 p-6 text-sm text-muted-foreground">
          <Spinner />
          Đang tải cột mốc...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="border-b">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="size-4" />
            Cột mốc hiện tại
          </CardTitle>
          <span className="text-xs font-bold uppercase text-muted-foreground">
            {headerLabel}
          </span>
        </div>
      </CardHeader>
      <CardContent className="grid gap-5 pt-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <InfoBlock
              label="Bước"
              value={
                milestone?.currentStepTitle ??
                stepLabels[milestone?.currentStep ?? "DOCUMENT"]
              }
            />
            <InfoBlock label="Trạng thái" value={formatStatus(milestone?.status)} />
            <InfoBlock
              label="Bước 1 đã được phê duyệt"
              value={formatDate(milestone?.step1ApprovedAt)}
            />
            <InfoBlock
              label="Bước 2 đã được phê duyệt"
              value={formatDate(milestone?.step2ApprovedAt)}
            />
          </div>
        </div>

        <div className="min-w-0 rounded-lg border border-border bg-background p-4">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <FileCheck2 className="size-4" />
            Sản phẩm bàn giao
          </h3>
          {latestDeliverable ? (
            <DeliverableItem
              projectId={projectId}
              deliverable={latestDeliverable}
              compact
            />
          ) : (
            <EmptyInline
              icon={Inbox}
              title="Chưa có sản phẩm bàn giao"
              description="Tệp hiện được gửi sẽ xuất hiện tại đây."
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrentMilestoneCard;

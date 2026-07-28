import { History, Inbox } from "lucide-react";

import DeliverableItem from "@/components/projects/workspace/DeliverableItem";
import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectDeliverable } from "@/types/project.type";

type DeliverableHistoryCardProps = {
  projectId: number;
  deliverables: ProjectDeliverable[];
  isLoading: boolean;
};

const DeliverableHistoryCard = ({
  projectId,
  deliverables,
  isLoading,
}: DeliverableHistoryCardProps) => (
  <Card className="flex h-full min-h-0 flex-col border-border bg-card shadow-sm">
    <CardHeader className="flex-row items-center justify-between gap-3 border-b">
      <CardTitle className="flex items-center gap-2 text-base">
        <History className="size-4" />
        Lịch sử bàn giao
      </CardTitle>
      {!isLoading && (
        <Badge variant="muted">
          {deliverables.length} {deliverables.length === 1 ? "phiên bản" : "phiên bản"}
        </Badge>
      )}
    </CardHeader>
    <CardContent className="min-h-0 flex-1 overflow-y-auto pt-6">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Đang tải sản phẩm bàn giao...
        </div>
      ) : deliverables.length > 0 ? (
        <div className="space-y-3">
          {deliverables.map((deliverable) => (
            <DeliverableItem
              key={deliverable.deliverableId}
              projectId={projectId}
              deliverable={deliverable}
            />
          ))}
        </div>
      ) : (
        <EmptyInline
          icon={Inbox}
          title="Chưa có sản phẩm bàn giao nào được gửi"
          description="Các phiên bản tài liệu và mã nguồn đã gửi sẽ hiển thị tại đây."
        />
      )}
    </CardContent>
  </Card>
);

export default DeliverableHistoryCard;

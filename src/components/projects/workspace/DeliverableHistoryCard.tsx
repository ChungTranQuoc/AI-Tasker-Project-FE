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
  <Card className="border-border bg-card shadow-sm">
    <CardHeader className="flex-row items-center justify-between gap-3 border-b">
      <CardTitle className="flex items-center gap-2 text-base">
        <History className="size-4" />
        Deliverable History
      </CardTitle>
      {!isLoading && (
        <Badge variant="muted">
          {deliverables.length} {deliverables.length === 1 ? "version" : "versions"}
        </Badge>
      )}
    </CardHeader>
    <CardContent className="pt-6">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Loading deliverables...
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
          title="No deliverables submitted"
          description="Submitted document and source code versions will show here."
        />
      )}
    </CardContent>
  </Card>
);

export default DeliverableHistoryCard;

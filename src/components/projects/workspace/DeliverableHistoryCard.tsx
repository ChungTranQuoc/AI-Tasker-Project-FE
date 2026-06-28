import { Inbox } from "lucide-react";

import DeliverableItem from "@/components/projects/workspace/DeliverableItem";
import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectDeliverable } from "@/types/project.type";

type DeliverableHistoryCardProps = {
  deliverables: ProjectDeliverable[];
  isLoading: boolean;
};

const DeliverableHistoryCard = ({
  deliverables,
  isLoading,
}: DeliverableHistoryCardProps) => (
  <Card>
    <CardHeader>
      <CardTitle className="text-base">Deliverable History</CardTitle>
    </CardHeader>
    <CardContent>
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

import { WalletCards } from "lucide-react";

import { InfoRow } from "@/components/projects/workspace/WorkspaceInfo";
import {
  formatDate,
  formatStatus,
} from "@/components/projects/workspace/workspaceHelpers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProjectCard } from "@/types/project.type";

const EscrowCard = ({ project }: { project: ProjectCard | null }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-base">
        <WalletCards className="size-4" />
        Escrow
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-3">
      <InfoRow label="Escrow status" value={formatStatus(project?.escrowStatus)} />
      <InfoRow label="Payment status" value={formatStatus(project?.paymentStatus)} />
      <InfoRow
        label="Payment deadline"
        value={formatDate(project?.paymentDeadlineAt)}
      />
    </CardContent>
  </Card>
);

export default EscrowCard;

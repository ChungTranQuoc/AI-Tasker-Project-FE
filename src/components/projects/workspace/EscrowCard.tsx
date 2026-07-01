import { WalletCards } from "lucide-react";

import { formatMoney } from "@/components/projects/workspace/workspaceHelpers";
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
    <CardContent>
      <p className="text-3xl font-black text-foreground">
        {formatMoney(project?.budget)}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">Project escrow balance</p>
    </CardContent>
  </Card>
);

export default EscrowCard;

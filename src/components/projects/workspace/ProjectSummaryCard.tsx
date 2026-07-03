import { FileText } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InfoRow } from "@/components/projects/workspace/WorkspaceInfo";
import {
  formatDate,
  formatMoney,
} from "@/components/projects/workspace/workspaceHelpers";
import type { ProjectCard } from "@/types/project.type";

type ProjectSummaryCardProps = {
  project: ProjectCard | null;
  projectId: number;
};

const ProjectSummaryCard = ({ project, projectId }: ProjectSummaryCardProps) => (
  <Card className="border-border bg-card shadow-sm">
    <CardHeader className="border-b">
      <CardTitle className="flex items-center gap-2 text-base">
        <FileText className="size-4" />
        Project Info
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <InfoRow label="Project ID" value={`#${projectId}`} />
      <InfoRow label="Client" value={project?.clientName ?? project?.companyName} />
      <InfoRow label="Expert" value={project?.expertName} />
      <InfoRow label="Budget" value={formatMoney(project?.budget)} />
      <InfoRow label="Deadline" value={formatDate(project?.deadlineAt)} />
      <InfoRow label="Timeline" value={project?.timeline} />
    </CardContent>
  </Card>
);

export default ProjectSummaryCard;

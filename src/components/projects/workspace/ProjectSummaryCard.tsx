import { FileText } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InfoRow } from "@/components/projects/workspace/WorkspaceInfo";
import {
  formatDate,
  formatMoney,
} from "@/components/projects/workspace/workspaceHelpers";
import type { ProjectCard } from "@/types/project.type";
import { normalizeTimelineLabel } from "@/utils/timeline";

type ProjectSummaryCardProps = {
  project: ProjectCard | null;
};

const ProjectSummaryCard = ({ project }: ProjectSummaryCardProps) => (
  <Card className="border-border bg-card shadow-sm">
    <CardHeader className="border-b">
      <CardTitle className="flex items-center gap-2 text-base">
        <FileText className="size-4" />
        Thông tin dự án
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <InfoRow label="Khách hàng" value={project?.clientName ?? project?.companyName} />
      <InfoRow label="Chuyên gia" value={project?.expertName} />
      <InfoRow label="Ngân sách" value={formatMoney(project?.budget)} />
      <InfoRow label="Hạn hoàn thành" value={formatDate(project?.deadlineAt)} />
      <InfoRow
        label="Thời gian"
        value={normalizeTimelineLabel(project?.timeline)}
      />
    </CardContent>
  </Card>
);

export default ProjectSummaryCard;

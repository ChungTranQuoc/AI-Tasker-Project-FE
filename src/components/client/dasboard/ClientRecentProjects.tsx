import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { formatStatusLabel } from "@/lib/statusLabel";
import type { ProjectCard } from "@/types/project.type";

type ClientRecentProjectsProps = {
  projects: ProjectCard[];
  isLoading?: boolean;
  onViewAll?: () => void;
};

function formatStatus(value?: string | null) {
  return formatStatusLabel(value);
}

function ClientRecentProjects({
  projects,
  isLoading = false,
  onViewAll,
}: ClientRecentProjectsProps) {
  const recentProjects = projects.slice(0, 4);

  return (
    <SectionCard
      title="Dự án gần đây"
      actionText="Xem tất cả dự án"
      onAction={onViewAll}
    >
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Đang tải dự án...
        </div>
      ) : recentProjects.length ? (
        <div className="space-y-5">
        {recentProjects.map((project) => (
          <div
            key={project.projectId ?? project.invitationId}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <h3 className="font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {project.description || project.expectedOutput || "Không có mô tả"}
              </p>
            </div>

            <Badge variant="secondary">
              {formatStatus(project.workflowStatus ?? project.projectStatus)}
            </Badge>
          </div>
        ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Chưa có dự án. Các dự án đã thanh toán sẽ xuất hiện tại đây.
        </p>
      )}
    </SectionCard>
  );
}

export default ClientRecentProjects;

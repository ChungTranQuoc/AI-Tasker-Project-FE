import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import type { ProjectCard } from "@/types/project.type";

type ExpertCurrentProjectsProps = {
  projects: ProjectCard[];
  isLoading?: boolean;
};

function formatDate(value?: string | null) {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatStatus(value?: string | null) {
  const statusLabels: Record<string, string> = {
    ACTIVE: "Đang hoạt động",
    CANCELED: "Đã hủy",
    COMPLETED: "Đã hoàn thành",
    DISPUTED: "Đang tranh chấp",
    WAITING_ESCROW: "Chờ ký quỹ",
    WAITING_EXPERT_ACCEPT: "Chờ chuyên gia chấp nhận",
  };

  return value ? statusLabels[value] ?? value.replaceAll("_", " ") : "Không xác định";
}

function getProgress(project: ProjectCard) {
  const steps = project.steps ?? [];

  if (!steps.length) return project.projectStatus === "COMPLETED" ? 100 : 0;

  const doneCount = steps.filter((step) => step.status === "DONE").length;
  const currentBonus = steps.some((step) => step.status === "CURRENT") ? 0.5 : 0;

  return Math.round(((doneCount + currentBonus) / steps.length) * 100);
}

function ExpertCurrentProjects({
  projects,
  isLoading = false,
}: ExpertCurrentProjectsProps) {
  const currentProjects = projects
    .filter((project) =>
      ["ACTIVE", "DISPUTED"].includes(
        String(project.workflowStatus ?? project.projectStatus ?? ""),
      ),
    )
    .slice(0, 5);

  return (
    <SectionCard title="Dự án hiện tại" actionText="Xem tất cả dự án">
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Đang tải dự án...
        </div>
      ) : currentProjects.length ? (
      <div className="app-contained-table">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-sm uppercase text-muted-foreground">
              <th className="pb-4 font-bold">Tên dự án</th>
              <th className="pb-4 font-bold">Khách hàng</th>
              <th className="pb-4 font-bold">Tiến độ cột mốc</th>
              <th className="pb-4 font-bold">Hạn hoàn thành</th>
              <th className="pb-4 font-bold">Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {currentProjects.map((project) => (
              <tr
                key={project.projectId ?? project.invitationId}
                className="border-b last:border-b-0"
              >
                <td className="py-4">
                  <h3 className="font-bold text-foreground">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Dự án #{project.projectId}
                  </p>
                </td>

                <td className="py-4 text-sm text-muted-foreground">
                  {project.clientName ?? project.companyName ?? "Không có"}
                </td>

                <td className="py-4">
                  <div className="mb-2 flex justify-between text-xs">
                    <span>{project.currentStepTitle ?? "Cột mốc"}</span>
                    <span>{getProgress(project)}%</span>
                  </div>

                  <Progress value={getProgress(project)} />
                </td>

                <td className="py-4 text-sm text-muted-foreground">
                  {formatDate(project.deadlineAt)}
                </td>

                <td className="py-4">
                  <Badge variant="secondary">
                    {formatStatus(project.workflowStatus ?? project.projectStatus)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Chưa có dự án đang hoạt động.
        </p>
      )}
    </SectionCard>
  );
}

export default ExpertCurrentProjects;

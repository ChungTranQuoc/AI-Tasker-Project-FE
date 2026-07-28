import SectionCard from "@/components/dashboard/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { ROUTES } from "@/models/routePath";
import type { ProjectCard } from "@/types/project.type";
import { useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();
  const currentProjects = projects
    .filter((project) =>
      ["ACTIVE", "DISPUTED"].includes(
        String(project.workflowStatus ?? project.projectStatus ?? ""),
      ),
    )
    .slice(0, 5);

  return (
    <SectionCard
      title="Dự án hiện tại"
      actionText="Xem tất cả dự án"
      onAction={() =>
        navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.PROJECTS_DASHBOARD}`)
      }
    >
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          Đang tải dự án...
        </div>
      ) : currentProjects.length ? (
        <div className="max-w-full overflow-x-auto">
          <table className="w-full min-w-[1040px] table-fixed text-left text-sm">
            <colgroup>
              <col className="w-[34%]" />
              <col className="w-[14%]" />
              <col className="w-[28%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
            </colgroup>
            <thead>
              <tr className="border-b text-sm uppercase text-muted-foreground">
                <th className="pb-4 pr-8 font-bold">Tên dự án</th>
                <th className="pb-4 pr-6 font-bold">Khách hàng</th>
                <th className="pb-4 pr-8 font-bold">Tiến độ cột mốc</th>
                <th className="pb-4 pr-5 font-bold">Hạn hoàn thành</th>
                <th className="pb-4 font-bold">Trạng thái</th>
              </tr>
            </thead>

            <tbody>
              {currentProjects.map((project) => (
                <tr
                  key={project.projectId ?? project.invitationId}
                  className="border-b last:border-b-0"
                >
                  <td className="py-4 pr-8 align-middle">
                    <h3 className="break-words font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Dự án #{project.projectId}
                    </p>
                  </td>

                  <td className="py-4 pr-6 align-middle text-sm text-muted-foreground">
                    {project.clientName ?? project.companyName ?? "Không có"}
                  </td>

                  <td className="py-4 pr-8 align-middle">
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                      <span className="truncate">
                        {project.currentStepTitle ?? "Cột mốc"}
                      </span>
                      <span className="shrink-0">{getProgress(project)}%</span>
                    </div>

                    <Progress value={getProgress(project)} />
                  </td>

                  <td className="whitespace-nowrap py-4 pr-5 align-middle text-sm text-muted-foreground">
                    {formatDate(project.deadlineAt)}
                  </td>

                  <td className="py-4 align-middle">
                    <Badge variant="secondary" className="whitespace-nowrap">
                      {formatStatus(
                        project.workflowStatus ?? project.projectStatus,
                      )}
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

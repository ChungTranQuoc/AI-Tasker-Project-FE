import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Braces,
  Circle,
  ClipboardList,
  ExternalLink,
  Lock,
  ReceiptText,
  Trash2,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useDeleteInvitation } from "@/hooks/useInvitations";
import { useDeleteProject, useMyProjects } from "@/hooks/useMyProjects";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import type { ReferenceType } from "@/types/notification.type";
import type { ProjectCard, ProjectStep } from "@/types/project.type";

const PROJECT_REFERENCE_TYPES: ReferenceType[] = [
  "PROJECT",
  "ESCROW",
  "DELIVERABLE",
];

const statusStyles: Record<string, string> = {
  WAITING_EXPERT_ACCEPT: "border-amber-200 bg-amber-100 text-amber-700",
  WAITING_ESCROW: "border-orange-200 bg-orange-100 text-orange-700",
  ACTIVE: "border-orange-200 bg-orange-100 text-orange-700",
  DISPUTED: "border-amber-300 bg-amber-100 text-amber-800",
  COMPLETED: "border-emerald-200 bg-emerald-100 text-emerald-700",
  CANCELED: "border-red-200 bg-red-100 text-red-700",
  PAYMENT_EXPIRED: "border-red-200 bg-red-100 text-red-700",
  REJECTED: "border-red-200 bg-red-100 text-red-700",
  EXPIRED: "border-red-200 bg-red-100 text-red-700",
};

const escrowStyles: Record<string, string> = {
  UNPAID: "border-red-200 bg-red-100 text-red-700",
  HELD: "border-amber-200 bg-amber-100 text-amber-700",
  RELEASED: "border-emerald-200 bg-emerald-100 text-emerald-700",
  CANCELED: "border-red-200 bg-red-100 text-red-700",
};

const projectMilestoneIcons = {
  DOCUMENT: ClipboardList,
  SOURCE_CODE: Braces,
  FINAL_CONFIRMATION: BadgeCheck,
};

function formatMoney(value?: number | null) {
  if (value == null) return "N/A";

  return `${value.toLocaleString("vi-VN")} VND`;
}

function formatDate(value?: string | null) {
  if (!value) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function formatStatus(status: string) {
  const statusLabels: Record<string, string> = {
    ACTIVE: "Đang hoạt động",
    CANCELED: "Đã hủy",
    COMPLETED: "Đã hoàn thành",
    DISPUTED: "Đang tranh chấp",
    EXPIRED: "Đã hết hạn",
    HELD: "Đang được giữ",
    PAYMENT_EXPIRED: "Thanh toán đã hết hạn",
    PENDING: "Đang chờ",
    REJECTED: "Đã từ chối",
    RELEASED: "Đã giải ngân",
    UNPAID: "Chưa thanh toán",
    WAITING_ESCROW: "Chờ ký quỹ",
    WAITING_EXPERT_ACCEPT: "Chờ chuyên gia chấp nhận",
  };

  return statusLabels[status] ?? status.replaceAll("_", " ");
}

function getDisplayDeadline(project: ProjectCard) {
  return project.deadlineAt ?? project.paymentDeadlineAt ?? null;
}

function getWorkflowStatus(project: ProjectCard) {
  return (
    project.workflowStatus ??
    project.projectStatus ??
    project.invitationStatus ??
    "UNKNOWN"
  );
}

function canOpenProjectWorkspace(project: ProjectCard) {
  if (!project.projectId) {
    return false;
  }

  const workflowStatus = String(getWorkflowStatus(project)).toUpperCase();
  const escrowStatus = String(
    project.escrowStatus ?? project.paymentStatus ?? "",
  ).toUpperCase();

  return (
    project.canOpenWorkspace ||
    ["ACTIVE", "DISPUTED"].includes(workflowStatus) ||
    ["HELD", "DISPUTED"].includes(escrowStatus)
  );
}

function canDeleteProjectItem(project: ProjectCard) {
  if (project.sourceType === "INVITATION") {
    return project.invitationStatus !== "PENDING";
  }

  return project.projectStatus === "COMPLETED" ||
    project.projectStatus === "CANCELED";
}

function getDeleteBlockedMessage(project: ProjectCard) {
  return project.sourceType === "INVITATION"
    ? "Không thể xóa lời mời đang chờ"
    : "Không thể xóa dự án đang thực hiện";
}

function ProjectsDashboard() {
  useMarkNotificationsReadByReference(PROJECT_REFERENCE_TYPES);
  const [deleteProjectTarget, setDeleteProjectTarget] =
    useState<ProjectCard | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { data: projects = [], isError, isLoading, refetch } =
    useMyProjects("");
  const deleteProject = useDeleteProject();
  const deleteInvitation = useDeleteInvitation();

  const projectCountLabel = useMemo(() => {
    if (!projects.length) return "Không có dự án";
    return `${projects.length} dự án`;
  }, [projects.length]);

  const handleOpenWorkspace = (project: ProjectCard) => {
    if (!project.projectId) {
      toast.error("Không gian làm việc dự án chưa khả dụng");
      return;
    }

    const basePath = location.pathname.startsWith(ROUTES.EXPERT_PAGE)
      ? ROUTES.EXPERT_PAGE
      : ROUTES.CLIENT_PAGE;

    navigate(
      `${basePath}/${ROUTES.PROJECTS_DASHBOARD}/${project.projectId}/workspace`,
      { state: { project } },
    );
  };

  const handleOpenCompletedProject = (project: ProjectCard) => {
    if (!project.projectId) {
      toast.error("Dự án đã hoàn thành chưa khả dụng");
      return;
    }

    if (location.pathname.startsWith(ROUTES.EXPERT_PAGE)) {
      navigate(
        `${ROUTES.EXPERT_PAGE}/${ROUTES.PROJECTS_DASHBOARD}/${project.projectId}/workspace`,
        { state: { project } },
      );
      return;
    }

    navigate(
      `${ROUTES.CLIENT_PAGE}/${ROUTES.MYAISERVICES}?tab=completed-projects&projectId=${project.projectId}`,
      { state: { project } },
    );
  };

  const handleDeleteProjectClick = (project: ProjectCard) => {
    if (!canDeleteProjectItem(project)) {
      toast.info(getDeleteBlockedMessage(project));
      return;
    }

    setDeleteProjectTarget(project);
  };

  const handleConfirmDeleteProject = () => {
    if (!deleteProjectTarget) return;

    if (deleteProjectTarget.sourceType === "INVITATION") {
      deleteInvitation.mutate(deleteProjectTarget.invitationId, {
        onSuccess: () => setDeleteProjectTarget(null),
      });
      return;
    }

    if (!deleteProjectTarget.projectId) return;

    deleteProject.mutate(deleteProjectTarget.projectId, {
      onSuccess: () => setDeleteProjectTarget(null),
    });
  };

  const isDeletingProjectItem = (project: ProjectCard) => {
    if (project.sourceType === "INVITATION") {
      return (
        deleteInvitation.isPending &&
        deleteInvitation.variables === project.invitationId
      );
    }

    return (
      deleteProject.isPending &&
      deleteProject.variables === project.projectId
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dự án</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Xem và quản lý các dự án đang hoạt động, đang chờ và đã hoàn thành.
          </p>
        </div>

        <div className="text-sm font-medium text-muted-foreground">
          {projectCountLabel}
        </div>
      </div>

      {isLoading ? (
        <ProjectsLoading />
      ) : isError ? (
        <ProjectsError onRetry={refetch} />
      ) : projects.length ? (
        <div className="space-y-4">
          {projects.map((project) => (
            <ProjectCardItem
              key={`${project.sourceType ?? "PROJECT"}-${project.projectId ?? project.invitationId}`}
              project={project}
              onOpenWorkspace={() => handleOpenWorkspace(project)}
              onOpenProjectResult={() => handleOpenCompletedProject(project)}
              onDeleteProject={() => handleDeleteProjectClick(project)}
              isDeleting={isDeletingProjectItem(project)}
            />
          ))}
        </div>
      ) : (
        <ProjectsEmpty />
      )}

      <ConfirmActionDialog
        open={Boolean(deleteProjectTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteProjectTarget(null);
        }}
        title={
          deleteProjectTarget?.sourceType === "INVITATION"
            ? "Xóa lời mời?"
            : "Xóa dự án?"
        }
        description="Mục này sẽ bị ẩn khỏi danh sách. Không thể xóa lời mời đang chờ và dự án đang thực hiện."
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        destructive
        isPending={deleteProject.isPending || deleteInvitation.isPending}
        onConfirm={handleConfirmDeleteProject}
      />
    </div>
  );
}

type ProjectCardItemProps = {
  project: ProjectCard;
  onOpenWorkspace: () => void;
  onOpenProjectResult: () => void;
  onDeleteProject: () => void;
  isDeleting: boolean;
};

function ProjectCardItem({
  project,
  onOpenWorkspace,
  onOpenProjectResult,
  onDeleteProject,
  isDeleting,
}: ProjectCardItemProps) {
  const workflowStatus = getWorkflowStatus(project);
  const isDisputed = workflowStatus === "DISPUTED";

  return (
    <article
      className={cn(
        "rounded-lg border bg-background p-5 shadow-sm transition-colors",
        isDisputed && "border-amber-300 bg-amber-50/80",
      )}
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_180px]">
        <div className="min-w-0 space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                {project.title}
              </h2>
              <Badge
                className={cn(
                  "border",
                  statusStyles[workflowStatus] ??
                    "border-border bg-muted text-muted-foreground",
                )}
              >
                {formatStatus(workflowStatus)}
              </Badge>
              {project.escrowStatus && (
                <Badge
                  className={cn(
                    "border",
                    escrowStyles[project.escrowStatus] ??
                      "border-border bg-muted text-muted-foreground",
                  )}
                >
                  Ký quỹ: {formatStatus(project.escrowStatus)}
                </Badge>
              )}
            </div>

            {isDisputed ? (
              <div className="inline-flex max-w-full items-center gap-2 rounded-md border border-amber-200 bg-white px-3 py-2 text-xs font-semibold text-amber-800">
                <AlertTriangle className="size-3.5 shrink-0" />
                <span className="break-words">
                  Các thao tác dự án bị tạm dừng trong khi quản trị viên xem xét tranh chấp.
                </span>
              </div>
            ) : null}

            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {project.description || project.expectedOutput || "Không có mô tả dự án"}
            </p>
          </div>

          <div className="grid gap-4 border-t pt-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <ProjectMeta label="Khách hàng" value={project.clientName ?? project.companyName} />
            <ProjectMeta label="Chuyên gia" value={project.expertName} />
            <ProjectMeta label="Ngân sách" value={formatMoney(project.budget)} />
            <ProjectMeta label="Hạn hoàn thành" value={formatDate(getDisplayDeadline(project))} />
          </div>

          <ProjectProgress project={project} />
        </div>

        <ProjectActions
          project={project}
          onOpenWorkspace={onOpenWorkspace}
          onOpenProjectResult={onOpenProjectResult}
          onDeleteProject={onDeleteProject}
          isDeleting={isDeleting}
        />
      </div>
    </article>
  );
}

function ProjectMeta({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold uppercase text-muted-foreground">{label}</p>
      <p className="mt-1 truncate font-semibold text-foreground">
        {value || "Không có"}
      </p>
    </div>
  );
}

function ProjectProgress({ project }: { project: ProjectCard }) {
  const steps = project.steps ?? [];
  const workflowStatus = getWorkflowStatus(project);
  const isPendingFlow = [
    "WAITING_EXPERT_ACCEPT",
    "WAITING_ESCROW",
    "PAYMENT_EXPIRED",
  ].includes(workflowStatus);

  if (workflowStatus === "DISPUTED") {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <div className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-700" />
          <div className="min-w-0">
            <p className="font-semibold">
              Bước hiện tại: {project.currentStepTitle ?? "Dự án đang tranh chấp"}
            </p>
            <p className="mt-1 break-words text-xs leading-5 text-amber-800">
              Quản trị viên đang xem xét dự án. Các thao tác với cột mốc, ký quỹ, sản phẩm bàn giao và tin nhắn bị khóa cho đến khi có quyết định.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isPendingFlow) {
    const isExpired = workflowStatus === "PAYMENT_EXPIRED";

    return (
      <div
        className={cn(
          "rounded-lg border p-4 text-sm",
          isExpired
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-orange-200 bg-orange-50 text-orange-700",
        )}
      >
        <div className="flex items-start gap-2">
          <Circle
            className={cn(
              "mt-0.5 size-4 fill-current",
              isExpired ? "text-red-500" : "text-orange-500",
            )}
          />
          <div>
            <p className="font-semibold">
              Bước hiện tại: {project.currentStepTitle ?? formatStatus(workflowStatus)}
            </p>
            {project.currentStepDescription && (
              <p className="mt-1 text-xs leading-5">
                {project.currentStepDescription}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-muted/50 p-4">
      {project.currentStepTitle && (
        <p className="mb-3 text-xs font-semibold text-primary">
          Bước hiện tại: {project.currentStepTitle}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3">
        {steps.map((step) => (
          <MilestoneStepView key={step.code} step={step} />
        ))}
      </div>
    </div>
  );
}

function MilestoneStepView({ step }: { step: ProjectStep }) {
  const isDone = step.status === "DONE";
  const isCurrent = step.status === "CURRENT";
  const StepIcon =
    projectMilestoneIcons[step.code as keyof typeof projectMilestoneIcons] ??
    Circle;

  return (
    <div className="min-w-0 text-center">
      <div
        className={cn(
          "mx-auto flex size-8 items-center justify-center rounded-full border text-xs",
          isDone && "border-emerald-500 bg-emerald-500 text-white",
          isCurrent && "border-foreground bg-foreground text-background",
          step.status === "LOCKED" && "border-border bg-background text-muted-foreground",
        )}
      >
        {isDone ? (
          <BadgeCheck className="size-4" />
        ) : step.status === "LOCKED" ? (
          <Lock className="size-3.5" />
        ) : (
          <StepIcon className="size-3.5" />
        )}
      </div>
      <p
        className={cn(
          "mt-2 truncate text-xs font-semibold",
          isDone && "text-emerald-700",
          isCurrent && "text-foreground",
          step.status === "LOCKED" && "text-muted-foreground",
        )}
        title={step.label}
      >
        {step.label}
      </p>
    </div>
  );
}

function ProjectActions({
  project,
  onOpenWorkspace,
  onOpenProjectResult,
  onDeleteProject,
  isDeleting,
}: ProjectCardItemProps) {
  if (project.canPayWithSepay) {
    return (
      <div className="flex flex-col justify-center gap-2 lg:items-stretch">
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            toast.info("Thanh toán ký quỹ từ trang Lời mời của khách hàng.")
          }
        >
          <ReceiptText className="size-4" />
          Mở danh sách lời mời
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info("Màn hình trạng thái thanh toán chưa được kết nối")}
        >
          Xem chi tiết
        </Button>
        <ProjectDeleteButton
          project={project}
          onDeleteProject={onDeleteProject}
          isDeleting={isDeleting}
        />
      </div>
    );
  }

  if (canOpenProjectWorkspace(project)) {
    return (
      <div className="flex flex-col justify-center gap-2 lg:items-stretch">
        <Button
          type="button"
          onClick={onOpenWorkspace}
        >
          <ExternalLink className="size-4" />
          Mở không gian làm việc
        </Button>
        <ProjectDeleteButton
          project={project}
          onDeleteProject={onDeleteProject}
          isDeleting={isDeleting}
        />
      </div>
    );
  }

  if (project.canViewSummary || project.canDownloadReceipt) {
    return (
      <div className="flex flex-col justify-center gap-2 lg:items-stretch">
        <Button type="button" onClick={onOpenProjectResult}>
          <ExternalLink className="size-4" />
          Mở dự án
        </Button>
        <ProjectDeleteButton
          project={project}
          onDeleteProject={onDeleteProject}
          isDeleting={isDeleting}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center gap-2 lg:items-stretch">
      <Button
        type="button"
        variant="outline"
        onClick={() => toast.info("Trang chi tiết dự án chưa được kết nối")}
      >
        <ReceiptText className="size-4" />
        Xem chi tiết
      </Button>
      <ProjectDeleteButton
        project={project}
        onDeleteProject={onDeleteProject}
        isDeleting={isDeleting}
      />
    </div>
  );
}

function ProjectDeleteButton({
  project,
  onDeleteProject,
  isDeleting,
}: {
  project: ProjectCard;
  onDeleteProject: () => void;
  isDeleting: boolean;
}) {
  const canDelete = canDeleteProjectItem(project);

  return (
    <Button
      type="button"
      variant="outline"
      disabled={!canDelete || isDeleting}
      title={
        canDelete
          ? "Xóa"
          : getDeleteBlockedMessage(project)
      }
      onClick={onDeleteProject}
    >
      {isDeleting ? <Spinner /> : <Trash2 className="size-4" />}
      {isDeleting ? "Đang xóa..." : "Xóa"}
    </Button>
  );
}

function ProjectsLoading() {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-background p-6 text-sm text-muted-foreground">
      <Spinner />
      Đang tải dự án...
    </div>
  );
}

function ProjectsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-lg border bg-background p-6">
      <p className="text-sm text-muted-foreground">Tải dự án thất bại.</p>
      <Button type="button" className="mt-4" onClick={onRetry}>
        Thử lại
      </Button>
    </div>
  );
}

function ProjectsEmpty() {
  return (
    <div className="rounded-lg border bg-background p-10 text-center">
      <p className="font-semibold text-foreground">Không tìm thấy dự án</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Dự án được mời và chấp nhận sẽ xuất hiện tại đây sau khi khách hàng gửi lời mời.
      </p>
    </div>
  );
}

export default ProjectsDashboard;

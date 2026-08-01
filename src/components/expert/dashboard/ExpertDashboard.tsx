import ExpertCurrentProjects from "./ExpertCurrentProjects";
import ExpertEarningsCard from "./ExpertEarningsCard";
import ExpertInvitations from "./ExpertInvitations";
import ExpertServicePerformance from "./ExpertServicePerformance";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useExpertInvitations } from "@/hooks/useInvitations";
import { useMyAIServices } from "@/hooks/useMyAIServices";
import { useMyProjects } from "@/hooks/useMyProjects";
import { useWalletDashboard } from "@/hooks/useWalletDashboard";
import { ROUTES } from "@/models/routePath";
import { BriefcaseBusiness, CheckCircle2, Mail, Store, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";

type DashboardMetricProps = {
  label: string;
  value: string | number;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  isLoading?: boolean;
};

function DashboardMetric({
  label,
  value,
  detail,
  icon: Icon,
  isLoading = false,
}: DashboardMetricProps) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {isLoading ? "..." : value}
          </p>
          <p className="mt-1 truncate text-xs text-muted-foreground">{detail}</p>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}

function ExpertDashboard() {
  const navigate = useNavigate();
  const projectsQuery = useMyProjects("");
  const invitationsQuery = useExpertInvitations();
  const servicesQuery = useMyAIServices();
  const { walletQuery, transactionsQuery } = useWalletDashboard();
  const projects = projectsQuery.data ?? [];
  const invitations = invitationsQuery.data ?? [];
  const services = servicesQuery.data ?? [];
  const activeProjects = projects.filter((project) =>
    ["WAITING_ESCROW", "ACTIVE", "DISPUTED"].includes(
      String(project.workflowStatus ?? project.projectStatus ?? ""),
    ),
  ).length;
  const completedProjects = projects.filter(
    (project) =>
      String(project.workflowStatus ?? project.projectStatus ?? "") ===
      "COMPLETED",
  ).length;
  const pendingInvitations = invitations.filter(
    (invitation) => invitation.invitationStatus === "PENDING",
  ).length;
  const openServices = services.filter(
    (service) => service.serviceStatus === "OPEN",
  ).length;
  const hasLoadingError = [
    projectsQuery,
    invitationsQuery,
    servicesQuery,
    walletQuery,
    transactionsQuery,
  ].some((query) => query.isError);

  const refreshDashboard = () => {
    void Promise.all([
      projectsQuery.refetch(),
      invitationsQuery.refetch(),
      servicesQuery.refetch(),
      walletQuery.refetch(),
      transactionsQuery.refetch(),
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Bảng điều khiển chuyên gia
          </h1>
          <p className="mt-2 text-muted-foreground">
            Theo dõi công việc, lời mời, dịch vụ và thu nhập từ dữ liệu mới nhất.
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.WALLET}`)}
          >
            <Wallet className="size-4" />
            Rút tiền
          </Button>
        </div>
      </div>

      {hasLoadingError ? (
        <div className="flex flex-col gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-destructive">
            Một số dữ liệu dashboard chưa tải được. Vui lòng thử lại.
          </p>
          <Button type="button" variant="outline" onClick={refreshDashboard}>
            Tải lại dữ liệu
          </Button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardMetric
          label="Dự án đang xử lý"
          value={activeProjects}
          detail="Gồm chờ ký quỹ, đang làm và tranh chấp"
          icon={BriefcaseBusiness}
          isLoading={projectsQuery.isLoading}
        />
        <DashboardMetric
          label="Dự án hoàn thành"
          value={completedProjects}
          detail="Dự án đã nghiệm thu"
          icon={CheckCircle2}
          isLoading={projectsQuery.isLoading}
        />
        <DashboardMetric
          label="Lời mời đang chờ"
          value={pendingInvitations}
          detail="Cần xem xét và phản hồi"
          icon={Mail}
          isLoading={invitationsQuery.isLoading}
        />
        <DashboardMetric
          label="Dịch vụ đang mở"
          value={openServices}
          detail={`${services.length} dịch vụ đã tạo`}
          icon={Store}
          isLoading={servicesQuery.isLoading}
        />
      </div>

      <div className="grid items-stretch gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(20rem,0.8fr)]">
        <ExpertCurrentProjects
          projects={projects}
          isLoading={projectsQuery.isLoading}
        />
        <ExpertInvitations
          invitations={invitations}
          isLoading={invitationsQuery.isLoading}
        />
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-2">
        <ExpertEarningsCard
          wallet={walletQuery.data}
          transactions={transactionsQuery.data ?? []}
          isLoading={walletQuery.isLoading || transactionsQuery.isLoading}
        />
        <ExpertServicePerformance
          services={services}
          isLoading={servicesQuery.isLoading}
        />
      </div>
    </div>
  );
}

export default ExpertDashboard;

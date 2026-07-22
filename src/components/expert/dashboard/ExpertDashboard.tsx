import ExpertCurrentProjects from "./ExpertCurrentProjects";
import ExpertEarningsCard from "./ExpertEarningsCard";
import ExpertInvitations from "./ExpertInvitations";
import ExpertServicePerformance from "./ExpertServicePerformance";

import { Button } from "@/components/ui/button";
import { useExpertInvitations } from "@/hooks/useInvitations";
import { useMyAIServices } from "@/hooks/useMyAIServices";
import { useMyProjects } from "@/hooks/useMyProjects";
import { useWalletDashboard } from "@/hooks/useWalletDashboard";
import { ROUTES } from "@/models/routePath";
import { useNavigate } from "react-router-dom";

function ExpertDashboard() {
  const navigate = useNavigate();
  const projectsQuery = useMyProjects("");
  const invitationsQuery = useExpertInvitations();
  const servicesQuery = useMyAIServices();
  const { walletQuery, transactionsQuery } = useWalletDashboard();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Bảng điều khiển chuyên gia
          </h1>
          <p className="mt-2 text-muted-foreground">
            Theo dõi hiệu suất hằng tháng và tiến trình các dự án.
          </p>
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="outline">
            Xuất báo cáo
          </Button>

          <Button
            type="button"
            onClick={() => navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.WALLET}`)}
          >
            Rút tiền
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ExpertEarningsCard
          wallet={walletQuery.data}
          transactions={transactionsQuery.data ?? []}
          isLoading={walletQuery.isLoading || transactionsQuery.isLoading}
        />
        <ExpertServicePerformance
          services={servicesQuery.data ?? []}
          isLoading={servicesQuery.isLoading}
        />
        <ExpertInvitations
          invitations={invitationsQuery.data ?? []}
          isLoading={invitationsQuery.isLoading}
        />
      </div>

      <ExpertCurrentProjects
        projects={projectsQuery.data ?? []}
        isLoading={projectsQuery.isLoading}
      />
    </div>
  );
}

export default ExpertDashboard;

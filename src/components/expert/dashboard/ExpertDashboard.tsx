import ExpertCurrentProjects from "./ExpertCurrentProjects";
import ExpertEarningsCard from "./ExpertEarningsCard";
import ExpertInvitations from "./ExpertInvitations";
import ExpertServicePerformance from "./ExpertServicePerformance";

import { Button } from "@/components/ui/button";

function ExpertDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Expert Dashboard
          </h1>
          <p className="mt-2 text-muted-foreground">
            Track your monthly performance and project pipeline.
          </p>
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="outline">
            Generate Report
          </Button>

          <Button type="button">Withdraw Funds</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ExpertEarningsCard />
        <ExpertServicePerformance />
        <ExpertInvitations />
      </div>

      <ExpertCurrentProjects />
    </div>
  );
}

export default ExpertDashboard;

import ExpertEarningsCard from "./ExpertEarningsCard";
import ExpertInvitations from "./ExpertInvitations";
import ExpertCurrentProjects from "./ExpertCurrentProjects";
import ExpertServicePerformance from "./ExpertServicePerformance";



function ExpertDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#10251d]">
            Expert Dashboard
          </h1>
          <p className="mt-2 text-zinc-600">
            Good morning, Alex. Here's your performance for this month.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="rounded-md border bg-white px-4 py-2 text-sm font-medium text-[#10251d]">
            Generate Report
          </button>

          <button className="rounded-md bg-[#123f32] px-4 py-2 text-sm font-medium text-white">
            Withdraw Funds
          </button>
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
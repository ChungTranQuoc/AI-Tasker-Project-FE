import ClientAIAssistant from "@/components/client/dasboard/ClientAIAssistant";
import ClientRecentProjects from "@/components/client/dasboard/ClientRecentProjects";
import ClientRecentProposals from "@/components/client/dasboard/ClientRecentProposals";
import StatCard from "@/components/dashboard/StatCard";
import type { RootState } from "@/redux/store";
import { Briefcase, FileText, ListChecks, Wallet } from "lucide-react";
import { useSelector } from "react-redux";

const statCards = [
  { title: "Active Projects", value: "12", icon: Briefcase },
  { title: "Proposals", value: "18", icon: FileText },
  { title: "Tasks in Progress", value: "32", icon: ListChecks },
  { title: "Total Spend", value: "24.350.000 VND", icon: Wallet },
];

function ClientDashboard() {
  const user = useSelector((state: RootState) => state.currentUser);
  const displayName = user?.fullName || user?.username || "Client";

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground">
        Welcome back, {displayName}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">
        <ClientRecentProjects />

        <div className="space-y-6">
          <ClientRecentProposals />
          <ClientAIAssistant />
        </div>
      </div>
    </div>
  );
}

export default ClientDashboard;

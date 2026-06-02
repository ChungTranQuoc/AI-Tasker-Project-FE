import StatCard from "@/components/dashboard/StatCard";
import ClientAIAssistant from "@/components/client/dasboard/ClientAIAssistant";
import ClientRecentProjects from "@/components/client/dasboard/ClientRecentProjects";
import ClientRecentProposals from "@/components/client/dasboard/ClientRecentProposals";
import { Briefcase, FileText, ListChecks, Wallet } from "lucide-react";

function ClientDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#10251d]">
        Welcome back, QuangCute 👋
      </h1>

      <p className="mt-2 text-zinc-600">
       i love you so much
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Active Projects" value="12" icon={Briefcase} />
        <StatCard title="Proposals" value="18" icon={FileText} />
        <StatCard title="Tasks in Progress" value="32" icon={ListChecks} />
        <StatCard title="Total Spend" value="$24,350" icon={Wallet} />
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
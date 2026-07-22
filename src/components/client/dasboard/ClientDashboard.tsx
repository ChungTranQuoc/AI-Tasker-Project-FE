import ClientAIAssistant from "@/components/client/dasboard/ClientAIAssistant";
import ClientRecentProjects from "@/components/client/dasboard/ClientRecentProjects";
import ClientRecentProposals from "@/components/client/dasboard/ClientRecentProposals";
import StatCard from "@/components/dashboard/StatCard";
import { useMyInvoices } from "@/hooks/useInvoices";
import useMyJobPosts from "@/hooks/useMyJobPosts";
import { useMyProjects } from "@/hooks/useMyProjects";
import type { RootState } from "@/redux/store";
import { Briefcase, FileText, ListChecks, Wallet } from "lucide-react";
import { useMemo } from "react";
import { useSelector } from "react-redux";

const formatMoney = (value: number) =>
  `${value.toLocaleString("vi-VN")} VND`;

function ClientDashboard() {
  const user = useSelector((state: RootState) => state.currentUser);
  const displayName = user?.fullName || user?.username || "Khách hàng";
  const projectsQuery = useMyProjects("");
  const jobPosts = useMyJobPosts();
  const invoicesQuery = useMyInvoices("ALL");
  const projects = useMemo(() => projectsQuery.data ?? [], [projectsQuery.data]);
  const invoices = useMemo(() => invoicesQuery.data ?? [], [invoicesQuery.data]);
  const myJobPosts = jobPosts.data;

  const statCards = useMemo(() => {
    const activeProjects = projects.filter((project) =>
      ["ACTIVE", "DISPUTED"].includes(
        String(project.workflowStatus ?? project.projectStatus ?? ""),
      ),
    ).length;
    const proposalCount = myJobPosts.reduce(
      (sum, jobPost) => sum + (jobPost.applicationCount ?? 0),
      0,
    );
    const waitingClientTasks = projects.filter((project) =>
      ["WAITING_CLIENT_REVIEW", "REVISION_REQUESTED"].includes(
        String(project.milestoneStatus ?? ""),
      ),
    ).length;
    const totalSpend = invoices.reduce(
      (sum, invoice) => sum + (invoice.totalAmount ?? 0),
      0,
    );

    return [
      { title: "Dự án đang hoạt động", value: String(activeProjects), icon: Briefcase },
      { title: "Đề xuất", value: String(proposalCount), icon: FileText },
      {
        title: "Công việc đang thực hiện",
        value: String(waitingClientTasks),
        icon: ListChecks,
      },
      { title: "Tổng chi tiêu", value: formatMoney(totalSpend), icon: Wallet },
    ];
  }, [invoices, myJobPosts, projects]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground">
        Chào mừng bạn trở lại, {displayName}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">
        <ClientRecentProjects
          projects={projects}
          isLoading={projectsQuery.isLoading}
        />

        <div className="space-y-6">
          <ClientRecentProposals
            jobPosts={myJobPosts}
            isLoading={jobPosts.isLoading}
          />
          <ClientAIAssistant />
        </div>
      </div>
    </div>
  );
}

export default ClientDashboard;

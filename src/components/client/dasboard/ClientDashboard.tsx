import ClientRecentProjects from "@/components/client/dasboard/ClientRecentProjects";
import ClientRecentProposals from "@/components/client/dasboard/ClientRecentProposals";
import StatCard from "@/components/dashboard/StatCard";
import { useMyInvoices } from "@/hooks/useInvoices";
import useMyJobPosts from "@/hooks/useMyJobPosts";
import { useMyProjects } from "@/hooks/useMyProjects";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import { Briefcase, FileText, ListChecks, Wallet } from "lucide-react";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const formatMoney = (value: number) =>
  `${value.toLocaleString("vi-VN")} VND`;

function ClientDashboard() {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.currentUser);
  const displayName = user?.fullName || user?.username || "Khách hàng";
  const projectsQuery = useMyProjects("");
  const jobPosts = useMyJobPosts();
  const invoicesQuery = useMyInvoices("ALL");
  const projects = useMemo(() => projectsQuery.data ?? [], [projectsQuery.data]);
  const invoices = useMemo(() => invoicesQuery.data ?? [], [invoicesQuery.data]);
  const myJobPosts = jobPosts.data;

  const statCards = useMemo(() => {
    const activeProjects = projects.filter(
      (project) =>
        String(project.workflowStatus ?? project.projectStatus ?? "") ===
        "ACTIVE",
    ).length;
    const proposalCount = myJobPosts.reduce(
      (sum, jobPost) => sum + (jobPost.applicationCount ?? 0),
      0,
    );
    const waitingClientTasks = projects.filter(
      (project) => project.milestoneStatus === "WAITING_CLIENT_REVIEW",
    ).length;
    const totalSpend = invoices
      .filter((invoice) => invoice.invoiceStatus === "PAID")
      .reduce((sum, invoice) => sum + (invoice.totalAmount ?? 0), 0);

    return [
      { title: "Dự án đang hoạt động", value: String(activeProjects), icon: Briefcase },
      { title: "Đề xuất", value: String(proposalCount), icon: FileText },
      {
        title: "Chờ bạn duyệt",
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

      <div className="mt-8 grid grid-cols-1 items-start gap-6 xl:grid-cols-[2fr_1fr]">
        <ClientRecentProjects
          projects={projects}
          isLoading={projectsQuery.isLoading}
          onViewAll={() =>
            navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.PROJECTS_DASHBOARD}`)
          }
        />

        <ClientRecentProposals
          jobPosts={myJobPosts}
          isLoading={jobPosts.isLoading}
        />
      </div>
    </div>
  );
}

export default ClientDashboard;

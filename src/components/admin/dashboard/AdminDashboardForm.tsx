import { Button } from "@/components/ui/button";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import type { AdminRecentAccountsRequest, AdminRole, AdminUserStatus } from "@/types/admin-dashboard";
import {
  Activity,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  FileText,
  RefreshCcw,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import DashboardStatCard from "./DashboardStatCard";
import { formatNumber } from "./adminHepter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import UserGrowthChart from "./UserGrowthChart";
import RoleDistribution from "./RoleDistribution";
import ProjectStatusPanel from "./ProjectStatusPanel";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RecentAccountsTable from "./RecentAccountsTable";

function AdminDashboardForm() {
  const currentYear = new Date().getFullYear();

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<AdminRole | "ALL">("ALL");
  const [status, setStatus] = useState<AdminUserStatus | "ALL">("ALL");
  const [minutes, setMinutes] = useState("0");

  const recentAccountsRequest = useMemo<AdminRecentAccountsRequest>(
    () => ({
      page,
      size: 5,
      sortBy: "createAt",
      sortDirection: "DESCENDING",
      search: search.trim() || undefined,
      filter: {
        role: role === "ALL" ? undefined : role,
        userStatus: status === "ALL" ? undefined : status,
        minutes: Number(minutes),
      },
    }),
    [page, search, role, status, minutes],
  );

  const { summaryQuery, growthQuery, recentAccountsQuery } = useAdminDashboard(
    currentYear,
    recentAccountsRequest,
  );

  const summary = summaryQuery.data;
  const recentPage = recentAccountsQuery.data;
  const recentAccounts = recentPage?.content ?? [];
  const meta = recentPage?.metaData;

  const isLoadingSummary = summaryQuery.isLoading;
  const isLoadingGrowth = growthQuery.isLoading;
  const isLoadingRecent = recentAccountsQuery.isLoading;

  const refreshAll = () => {
    void summaryQuery.refetch();
    void growthQuery.refetch();
    void recentAccountsQuery.refetch();
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Manage platform accounts, projects, applications, and user growth.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={
            summaryQuery.isFetching ||
            growthQuery.isFetching ||
            recentAccountsQuery.isFetching
          }
          onClick={refreshAll}
        >
          <RefreshCcw
            className={
              summaryQuery.isFetching ||
              growthQuery.isFetching ||
              recentAccountsQuery.isFetching
                ? "size-4 animate-spin"
                : "size-4"
            }
          />
          Refresh
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          title="Total Accounts"
          value={summary?.users.total ?? 0}
          caption={`${formatNumber(summary?.users.clients)} clients, ${formatNumber(
            summary?.users.experts,
          )} experts`}
          icon={Users}
          tone="blue"
          loading={isLoadingSummary}
        />

        <DashboardStatCard
          title="Active Users"
          value={summary?.users.active ?? 0}
          caption="Accounts currently active"
          icon={Activity}
          tone="emerald"
          loading={isLoadingSummary}
        />

        <DashboardStatCard
          title="Total Projects"
          value={summary?.projects.total ?? 0}
          caption="All project records"
          icon={BriefcaseBusiness}
          tone="violet"
          loading={isLoadingSummary}
        />

        <DashboardStatCard
          title="Applications"
          value={summary?.applications.total ?? 0}
          caption="Total expert applications"
          icon={FileText}
          tone="orange"
          loading={isLoadingSummary}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle>User Growth Trend</CardTitle>

            <div className="rounded-md border px-3 py-1 text-sm text-muted-foreground">
              {currentYear}
            </div>
          </CardHeader>

          <CardContent>
            <UserGrowthChart
              data={growthQuery.data}
              loading={isLoadingGrowth}
            />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Roles</CardTitle>
            </CardHeader>

            <CardContent>
              <RoleDistribution
                clients={summary?.users.clients ?? 0}
                experts={summary?.users.experts ?? 0}
                admins={summary?.users.admins ?? 0}
                loading={isLoadingSummary}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Project Status</CardTitle>
            </CardHeader>

            <CardContent>
              <ProjectStatusPanel
                statuses={summary?.projects.statuses ?? {}}
                loading={isLoadingSummary}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Recent Accounts</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Filter and review newly created platform users.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => {
                    setPage(0);
                    setSearch(event.target.value);
                  }}
                  placeholder="Search name, email, phone"
                  className="pl-9"
                />
              </div>

              <Select
                value={role}
                onValueChange={(value) => {
                  setPage(0);
                  setRole(value as AdminRole | "ALL");
                }}
              >
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All roles</SelectItem>
                  <SelectItem value="CLIENT">Client</SelectItem>
                  <SelectItem value="EXPERT">Expert</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={status}
                onValueChange={(value) => {
                  setPage(0);
                  setStatus(value as AdminUserStatus | "ALL");
                }}
              >
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All status</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                  <SelectItem value="BANNED">Banned</SelectItem>
                  <SelectItem value="LOCKED">Locked</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={minutes}
                onValueChange={(value) => {
                  setPage(0);
                  setMinutes(value);
                }}
              >
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue placeholder="Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">All time</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="1440">24 hours</SelectItem>
                  <SelectItem value="10080">7 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <RecentAccountsTable
            data={recentAccounts}
            loading={isLoadingRecent}
          />

          <div className="flex items-center justify-between border-t px-4 py-3">
            <div className="text-sm text-muted-foreground">
              Page{" "}
              <span className="font-medium text-foreground">{page + 1}</span>
              {meta ? (
                <>
                  {" "}
                  · Showing{" "}
                  <span className="font-medium text-foreground">
                    {meta.currentElements}
                  </span>{" "}
                  accounts
                </>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasPrevious || recentAccountsQuery.isFetching}
                onClick={() => setPage((value) => Math.max(value - 1, 0))}
              >
                <ChevronLeft className="size-4" />
                Previous
              </Button>

              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasNext || recentAccountsQuery.isFetching}
                onClick={() => setPage((value) => value + 1)}
              >
                Next
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-dashed">
        <CardContent className="flex items-start gap-3 p-4 text-sm text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          <p>
            Pending verification, open disputes, and system audit log are
            skipped because the backend does not expose dashboard APIs for them
            yet.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

export default AdminDashboardForm;

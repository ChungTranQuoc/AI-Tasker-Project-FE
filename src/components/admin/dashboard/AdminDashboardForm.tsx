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
  Users,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import DashboardStatCard from "./DashboardStatCard";
import { formatNumber } from "./adminHepter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import UserGrowthChart from "./UserGrowthChart";
import RoleDistribution from "./RoleDistribution";
import ProjectStatusPanel from "./ProjectStatusPanel";
import { Input } from "@/components/ui/input";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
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

  const {
    summaryQuery,
    growthQuery,
    adminWalletBalanceQuery,
    recentAccountsQuery,
  } = useAdminDashboard(currentYear, recentAccountsRequest);

  const summary = summaryQuery.data;
  const adminWallet = adminWalletBalanceQuery.data;
  const recentPage = recentAccountsQuery.data;
  const recentAccounts = recentPage?.content ?? [];
  const meta = recentPage?.metaData;

  const isLoadingSummary = summaryQuery.isLoading;
  const isLoadingAdminWallet = adminWalletBalanceQuery.isLoading;
  const isLoadingGrowth = growthQuery.isLoading;
  const isLoadingRecent = recentAccountsQuery.isLoading;

  const refreshAll = () => {
    void summaryQuery.refetch();
    void adminWalletBalanceQuery.refetch();
    void growthQuery.refetch();
    void recentAccountsQuery.refetch();
  };

  const isRefreshing =
    summaryQuery.isFetching ||
    adminWalletBalanceQuery.isFetching ||
    growthQuery.isFetching ||
    recentAccountsQuery.isFetching;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bảng điều khiển quản trị</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Quản lý tài khoản, dự án, hồ sơ ứng tuyển và mức tăng trưởng người dùng trên nền tảng.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={isRefreshing}
          onClick={refreshAll}
        >
          <RefreshCcw
            className={isRefreshing ? "size-4 animate-spin" : "size-4"}
          />
          Làm mới
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <DashboardStatCard
          title="Tổng số tài khoản"
          value={summary?.users.total ?? 0}
          caption={`${formatNumber(summary?.users.clients)} khách hàng, ${formatNumber(
            summary?.users.experts,
          )} chuyên gia`}
          icon={Users}
          tone="orange"
          loading={isLoadingSummary}
        />

        <DashboardStatCard
          title="Người dùng đang hoạt động"
          value={summary?.users.active ?? 0}
          caption="Các tài khoản hiện đang hoạt động"
          icon={Activity}
          tone="emerald"
          loading={isLoadingSummary}
        />

        <DashboardStatCard
          title="Số dư quản trị"
          value={formatWalletMoney(adminWallet?.balance ?? 0, adminWallet?.currency)}
          caption="Tổng số dư ví trên nền tảng"
          icon={Wallet}
          tone="amber"
          loading={isLoadingAdminWallet}
        />

        <DashboardStatCard
          title="Tổng số dự án"
          value={summary?.projects.total ?? 0}
          caption="Tất cả bản ghi dự án"
          icon={BriefcaseBusiness}
          tone="rose"
          loading={isLoadingSummary}
        />

        <DashboardStatCard
          title="Hồ sơ ứng tuyển"
          value={summary?.applications.total ?? 0}
          caption="Tổng số hồ sơ ứng tuyển của chuyên gia"
          icon={FileText}
          tone="orange"
          loading={isLoadingSummary}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card className="flex h-full flex-col">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle>Xu hướng tăng trưởng người dùng</CardTitle>

            <div className="rounded-md border px-3 py-1 text-sm text-muted-foreground">
              {currentYear}
            </div>
          </CardHeader>

          <CardContent className="flex flex-1">
            <UserGrowthChart
              data={growthQuery.data}
              loading={isLoadingGrowth}
            />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vai trò tài khoản</CardTitle>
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
              <CardTitle>Trạng thái dự án</CardTitle>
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
              <CardTitle>Tài khoản gần đây</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Lọc và xem xét người dùng mới tạo trên nền tảng.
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
                  placeholder="Tìm theo tên, email, số điện thoại"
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
                  <SelectValue placeholder="Vai trò" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Tất cả vai trò</SelectItem>
                  <SelectItem value="CLIENT">Khách hàng</SelectItem>
                  <SelectItem value="EXPERT">Chuyên gia</SelectItem>
                  <SelectItem value="ADMIN">Quản trị viên</SelectItem>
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
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
                  <SelectItem value="ACTIVE">Đang hoạt động</SelectItem>
                  <SelectItem value="INACTIVE">Không hoạt động</SelectItem>
                  <SelectItem value="BANNED">Đã khóa</SelectItem>
                  <SelectItem value="LOCKED">Bị khóa</SelectItem>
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
                  <SelectValue placeholder="Khoảng thời gian" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Tất cả thời gian</SelectItem>
                  <SelectItem value="30">30 phút</SelectItem>
                  <SelectItem value="1440">24 giờ</SelectItem>
                  <SelectItem value="10080">7 ngày</SelectItem>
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
              Trang{" "}
              <span className="font-medium text-foreground">{page + 1}</span>
              {meta ? (
                <>
                  {" "}
                  · Đang hiển thị{" "}
                  <span className="font-medium text-foreground">
                    {meta.currentElements}
                  </span>{" "}
                  tài khoản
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
                Trước
              </Button>

              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasNext || recentAccountsQuery.isFetching}
                onClick={() => setPage((value) => value + 1)}
              >
                Tiếp
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

export default AdminDashboardForm;

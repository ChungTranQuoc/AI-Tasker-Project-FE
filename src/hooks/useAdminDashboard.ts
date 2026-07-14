import { adminDashboardApi } from "@/services/adminDashboardApi";
import { paymentApi } from "@/services/paymentApi";
import type { AdminRecentAccountsRequest } from "@/types/admin-dashboard";
import { useQuery } from "@tanstack/react-query";

export const adminDashboardQueryKeys = {
  summary: ["admin-dashboard", "summary"] as const,
  adminWalletBalance: ["admin-dashboard", "admin-wallet-balance"] as const,
  growth: (year: number) => ["admin-dashboard", "growth", year] as const,
  recentAccounts: (request: AdminRecentAccountsRequest) =>
    ["admin-dashboard", "recent-accounts", request] as const,
};

export const useAdminDashboard = (
  year: number,
  recentRequest: AdminRecentAccountsRequest,
) => {
  const summaryQuery = useQuery({
    queryKey: adminDashboardQueryKeys.summary,
    queryFn: adminDashboardApi.getSummary,
  });

  const growthQuery = useQuery({
    queryKey: adminDashboardQueryKeys.growth(year),
    queryFn: () => adminDashboardApi.getUserGrowth(year),
  });

  const adminWalletBalanceQuery = useQuery({
    queryKey: adminDashboardQueryKeys.adminWalletBalance,
    queryFn: paymentApi.getAdminWalletBalance,
  });

  const recentAccountsQuery = useQuery({
    queryKey: adminDashboardQueryKeys.recentAccounts(recentRequest),
    queryFn: () => adminDashboardApi.getRecentAccounts(recentRequest),
  });

  return {
    summaryQuery,
    growthQuery,
    adminWalletBalanceQuery,
    recentAccountsQuery,
  };
};

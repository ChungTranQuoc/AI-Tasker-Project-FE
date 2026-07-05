import api from "@/configs/api";
import type {
  AdminDashboardSummary,
  AdminRecentAccountsPage,
  AdminRecentAccountsRequest,
  AdminUserGrowth,
} from "@/types/admin-dashboard";
import type { APIResponse } from "@/types/auth";

export const adminDashboardApi = {
  getSummary: async () => {
    const res = await api.get<APIResponse<AdminDashboardSummary>>(
      "/admin/dashboard/summary",
    );
    return res.data.result;
  },

  getUserGrowth: async (year?: number) => {
    const res = await api.get<APIResponse<AdminUserGrowth>>(
      "/admin/dashboard/user-growth",
      { params: year ? { year } : undefined },
    );
    return res.data.result;
  },

  getRecentAccounts: async (payload: AdminRecentAccountsRequest) => {
    const res = await api.post<APIResponse<AdminRecentAccountsPage>>(
      "/admin/dashboard/recent-accounts/filter",
      payload,
    );
    return res.data.result;
  },
};

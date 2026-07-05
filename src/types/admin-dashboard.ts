import type { PageResponse, SortDirection } from "./dashboard-kit";

export type AdminDashboardSummary = {
  users: {
    total: number;
    clients: number;
    experts: number;
    admins: number;
    active: number;
  };
  projects: {
    total: number;
    statuses: Record<string, number>;
  };
  applications: {
    total: number;
  };
};

export type AdminRole = "CLIENT" | "EXPERT" | "ADMIN";
export type AdminUserStatus = "ACTIVE" | "INACTIVE" | "BANNED" | "LOCKED";

export type AdminUserGrowth = {
  labels: string[];
  clients: number[];
  experts: number[];
};

export type AdminRecentAccount = {
  userId: number;
  username?: string | null;
  fullName?: string | null;
  email: string;
  avatarUrl?: string | null;
  phone?: string | null;
  role: AdminRole;
  userStatus: AdminUserStatus;
  createAt: string;
};

export type AdminRecentAccountFilter = {
  role?: AdminRole;
  userStatus?: AdminUserStatus;
  minutes?: number;
};

export type AdminRecentAccountsRequest = {
  page: number;
  size: number;
  sortBy?: string;
  sortDirection?: SortDirection;
  search?: string;
  filter?: AdminRecentAccountFilter;
};

export type AdminRecentAccountsPage = PageResponse<AdminRecentAccount>;


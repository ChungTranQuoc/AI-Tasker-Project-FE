import type { AdminRole, AdminUserStatus } from "@/types/admin-dashboard";
import type { PageResponse, SortDirection } from "@/types/dashboard-kit";

export type AdminUserAccount = {
  userId: number;
  username?: string | null;
  email: string;
  fullName?: string | null;
  avatarUrl?: string | null;
  phone?: string | null;
  role: AdminRole;
  userStatus: AdminUserStatus;
  createAt?: string | null;
  updateAt?: string | null;
};

export type AdminUserFilter = {
  role?: AdminRole;
  userStatus?: AdminUserStatus;
};

export type AdminUsersRequest = {
  page: number;
  size: number;
  sortBy?: string;
  sortDirection?: SortDirection;
  search?: string;
  filter?: AdminUserFilter;
};

export type AdminUserUpdatePayload = {
  username?: string;
  email: string;
  password?: string;
  fullName?: string;
  avatarUrl?: string | null;
  phone?: string;
  role: AdminRole;
  userStatus?: AdminUserStatus;
};

export type AdminUsersPage = PageResponse<AdminUserAccount>;

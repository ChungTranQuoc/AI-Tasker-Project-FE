import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { adminUserApi } from "@/services/adminUserApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  AdminUserAccount,
  AdminUserUpdatePayload,
  AdminUsersRequest,
} from "@/types/admin-user.type";

export const adminUsersQueryKeys = {
  all: ["admin", "users"] as const,
  list: (request: AdminUsersRequest) =>
    ["admin", "users", "list", request] as const,
  detail: (userId: number) => ["admin", "users", "detail", userId] as const,
};

const getAdminUserErrorMessage = (error: ApiError, fallback: string) =>
  error.response?.data?.messages ?? error.response?.data?.message ?? fallback;

export function useAdminUsers(request: AdminUsersRequest) {
  return useQuery({
    queryKey: adminUsersQueryKeys.list(request),
    queryFn: () => adminUserApi.filterUsers(request),
  });
}

export function useAdminUserDetail(userId?: number | null) {
  return useQuery({
    queryKey: adminUsersQueryKeys.detail(userId ?? 0),
    queryFn: () => adminUserApi.getUser(userId ?? 0),
    enabled: Boolean(userId),
  });
}

export function useUpdateAdminUser() {
  const queryClient = useQueryClient();

  return useMutation<
    AdminUserAccount,
    ApiError,
    { userId: number; payload: AdminUserUpdatePayload }
  >({
    mutationFn: adminUserApi.updateUser,
    onSuccess: async (user) => {
      toast.success("Account updated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKeys.all }),
        queryClient.invalidateQueries({
          queryKey: adminUsersQueryKeys.detail(user.userId),
        }),
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
      ]);
    },
    onError: (error) => {
      toast.error(getAdminUserErrorMessage(error, "Update account failed"));
    },
  });
}

export function useBanAdminUser() {
  const queryClient = useQueryClient();

  return useMutation<AdminUserAccount, ApiError, number>({
    mutationFn: adminUserApi.banUser,
    onSuccess: async () => {
      toast.success("Account banned");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
      ]);
    },
    onError: (error) => {
      toast.error(getAdminUserErrorMessage(error, "Ban account failed"));
    },
  });
}

export function useActivateAdminUser() {
  const queryClient = useQueryClient();

  return useMutation<AdminUserAccount, ApiError, number>({
    mutationFn: adminUserApi.activateUser,
    onSuccess: async () => {
      toast.success("Account activated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
      ]);
    },
    onError: (error) => {
      toast.error(getAdminUserErrorMessage(error, "Activate account failed"));
    },
  });
}

export function useDeactivateAdminUser() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, number>({
    mutationFn: adminUserApi.deactivateUser,
    onSuccess: async () => {
      toast.success("Account deactivated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
      ]);
    },
    onError: (error) => {
      toast.error(getAdminUserErrorMessage(error, "Deactivate account failed"));
    },
  });
}

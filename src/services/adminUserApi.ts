import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  AdminUserAccount,
  AdminUserUpdatePayload,
  AdminUsersPage,
  AdminUsersRequest,
} from "@/types/admin-user.type";

export const adminUserApi = {
  filterUsers: async (payload: AdminUsersRequest): Promise<AdminUsersPage> => {
    const response = await api.post<APIResponse<AdminUsersPage>>(
      "/admin/users/filter",
      payload,
    );

    return response.data.result;
  },

  getUser: async (userId: number): Promise<AdminUserAccount> => {
    const response = await api.get<AdminUserAccount>(`/admin/users/${userId}`);

    return response.data;
  },

  updateUser: async ({
    userId,
    payload,
  }: {
    userId: number;
    payload: AdminUserUpdatePayload;
  }): Promise<AdminUserAccount> => {
    const response = await api.put<AdminUserAccount>(
      `/admin/users/${userId}`,
      payload,
    );

    return response.data;
  },

  banUser: async (userId: number): Promise<AdminUserAccount> => {
    const response = await api.patch<AdminUserAccount>(
      `/admin/users/${userId}/ban`,
    );

    return response.data;
  },

  activateUser: async (userId: number): Promise<AdminUserAccount> => {
    const response = await api.patch<AdminUserAccount>(
      `/admin/users/${userId}/activate`,
    );

    return response.data;
  },

  deactivateUser: async (userId: number): Promise<string> => {
    const response = await api.delete<APIResponse<string>>(
      `/admin/users/${userId}`,
    );

    return response.data.result ?? "INACTIVE";
  },
};

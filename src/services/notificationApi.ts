import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  NotificationResponse,
  UnreadNotificationCountResponse,
} from "@/types/notification.type";

export const notificationApi = {
  getMyNotifications: async (): Promise<NotificationResponse[]> => {
    const response =
      await api.get<APIResponse<NotificationResponse[]>>("/notifications/my");

    return response.data.result ?? [];
  },

  getMyUnreadNotifications: async (): Promise<NotificationResponse[]> => {
    const response = await api.get<APIResponse<NotificationResponse[]>>(
      "/notifications/my/unread",
    );

    return response.data.result ?? [];
  },

  countMyUnreadNotifications:
    async (): Promise<UnreadNotificationCountResponse> => {
      const response = await api.get<
        APIResponse<UnreadNotificationCountResponse>
      >("/notifications/my/unread-count");

      return response.data.result ?? { unreadCount: 0 };
    },

  markAsRead: async (notificationId: number): Promise<NotificationResponse> => {
    const response = await api.patch<APIResponse<NotificationResponse>>(
      `/notifications/${notificationId}/read`,
    );

    return response.data.result;
  },

  markAllAsRead: async (): Promise<number> => {
    const response =
      await api.patch<APIResponse<number>>("/notifications/read-all");

    return response.data.result ?? 0;
  },
};

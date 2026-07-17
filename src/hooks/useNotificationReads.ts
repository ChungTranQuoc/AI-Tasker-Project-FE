import { useEffect, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { notificationApi } from "@/services/notificationApi";
import type { ReferenceType } from "@/types/notification.type";

export const notificationQueryKeys = {
  all: ["notifications", "my"] as const,
  sidebarUnread: ["notifications", "my", "unread", "sidebar"] as const,
  sidebarUnreadCount: [
    "notifications",
    "my",
    "unread-count",
    "sidebar",
  ] as const,
};

export function useSidebarUnreadNotifications(enabled = true) {
  return useQuery({
    queryKey: notificationQueryKeys.sidebarUnread,
    queryFn: notificationApi.getMyUnreadNotifications,
    enabled,
    staleTime: 0,
    refetchOnMount: "always",
  });
}

export function useMarkNotificationsReadByReference(
  referenceTypes: ReferenceType[],
  enabled = true,
) {
  const queryClient = useQueryClient();
  const unreadNotificationsQuery = useSidebarUnreadNotifications(enabled);
  const referenceTypeSet = useMemo(
    () => new Set(referenceTypes),
    [referenceTypes],
  );
  const markAsReadMutation = useMutation({
    mutationFn: notificationApi.markAsRead,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["notifications"],
        }),
      ]);
    },
  });
  const unreadNotificationIds = useMemo(
    () =>
      (unreadNotificationsQuery.data ?? [])
        .filter((notification) =>
          referenceTypeSet.has(notification.referenceType),
        )
        .map((notification) => notification.notificationId)
        .sort((left, right) => left - right),
    [referenceTypeSet, unreadNotificationsQuery.data],
  );
  const { isPending, mutate } = markAsReadMutation;

  useEffect(() => {
    if (!enabled || isPending) return;

    unreadNotificationIds.forEach((notificationId) => {
      mutate(notificationId);
    });
  }, [enabled, isPending, mutate, unreadNotificationIds]);

  return unreadNotificationsQuery;
}

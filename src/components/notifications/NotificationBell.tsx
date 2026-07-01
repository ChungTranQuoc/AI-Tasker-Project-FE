import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, CheckCheck, Inbox, Loader2 } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useStompNotifications } from "@/hooks/useStompNotifications";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import { notificationApi } from "@/services/notificationApi";
import type { NotificationResponse } from "@/types/notification.type";

const notificationsQueryKey = (userId: number) =>
  ["notifications", "my", userId] as const;

const unreadCountQueryKey = (userId: number) =>
  ["notifications", "my", "unread-count", userId] as const;

function getDashboardBasePath(role?: string) {
  if (role === "CLIENT") return ROUTES.CLIENT_PAGE;
  if (role === "EXPERT") return ROUTES.EXPERT_PAGE;

  return "";
}

function getNotificationPath(
  notification: NotificationResponse,
  role?: string,
) {
  const dashboardBasePath = getDashboardBasePath(role);

  if (!dashboardBasePath) return "";

  switch (notification.referenceType) {
    case "CONVERSATION":
      return notification.referenceId
        ? `${dashboardBasePath}/${ROUTES.MESSAGES}/${notification.referenceId}`
        : `${dashboardBasePath}/${ROUTES.MESSAGES}`;
    case "PROJECT":
    case "DELIVERABLE":
    case "ESCROW":
      return notification.referenceId
        ? `${dashboardBasePath}/projects/${notification.referenceId}/workspace`
        : `${dashboardBasePath}/${ROUTES.PROJECTS_DASHBOARD}`;
    case "APPLICATION":
      return role === "CLIENT"
        ? `${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTMYJOBPOST}`
        : "";
    case "INVITATION":
      return role === "EXPERT"
        ? `${ROUTES.EXPERT_PAGE}/${ROUTES.EXPERTINVITATIONS}`
        : `${ROUTES.CLIENT_PAGE}/${ROUTES.PROJECTS_DASHBOARD}`;
    default:
      return "";
  }
}

function formatNotificationTime(createdAt: string) {
  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function sortNotifications(notifications: NotificationResponse[]) {
  return [...notifications].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

function NotificationBell() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const userInfo = useSelector((state: RootState) => state.currentUser);
  const userId = userInfo?.userId;
  const [open, setOpen] = useState(false);
  const [dismissedUnreadCount, setDismissedUnreadCount] = useState(0);

  const notificationListQueryKey = useMemo(
    () => (userId ? notificationsQueryKey(userId) : ["notifications", "my"]),
    [userId],
  );
  const notificationCountQueryKey = useMemo(
    () =>
      userId
        ? unreadCountQueryKey(userId)
        : ["notifications", "my", "unread-count"],
    [userId],
  );

  const notificationsQuery = useQuery({
    queryKey: notificationListQueryKey,
    queryFn: notificationApi.getMyNotifications,
    enabled: Boolean(userId),
  });

  const unreadCountQuery = useQuery({
    queryKey: notificationCountQueryKey,
    queryFn: notificationApi.countMyUnreadNotifications,
    enabled: Boolean(userId),
  });

  const notifications = useMemo(
    () => notificationsQuery.data ?? [],
    [notificationsQuery.data],
  );
  const sortedNotifications = useMemo(
    () => sortNotifications(notifications).slice(0, 10),
    [notifications],
  );
  const unreadCount =
    unreadCountQuery.data?.unreadCount ??
    notifications.filter((notification) => !notification.isRead).length;
  const visibleUnreadCount = Math.max(unreadCount - dismissedUnreadCount, 0);

  const handleIncomingNotification = useCallback(
    (notification: NotificationResponse) => {
      if (!userId || notification.userId !== userId) return;

      queryClient.setQueryData<NotificationResponse[]>(
        notificationListQueryKey,
        (currentNotifications = []) => {
          const existingNotification = currentNotifications.find(
            (item) => item.notificationId === notification.notificationId,
          );

          if (existingNotification) {
            return sortNotifications(
              currentNotifications.map((item) =>
                item.notificationId === notification.notificationId
                  ? notification
                  : item,
              ),
            );
          }

          return sortNotifications([notification, ...currentNotifications]);
        },
      );

      if (!notification.isRead) {
        queryClient.setQueryData<{ unreadCount: number }>(
          notificationCountQueryKey,
          (currentCount) => ({
            unreadCount: (currentCount?.unreadCount ?? 0) + 1,
          }),
        );
      }

      toast.info(`${notification.title}: ${notification.content}`, {
        toastId: `notification-${notification.notificationId}`,
      });
    },
    [
      notificationCountQueryKey,
      notificationListQueryKey,
      queryClient,
      userId,
    ],
  );

  useStompNotifications({
    userId,
    enabled: Boolean(userId),
    onNotification: handleIncomingNotification,
  });

  const markAsReadMutation = useMutation({
    mutationFn: notificationApi.markAsRead,
    onSuccess: (updatedNotification) => {
      const currentNotifications =
        queryClient.getQueryData<NotificationResponse[]>(
          notificationListQueryKey,
        ) ?? [];
      const wasUnread = currentNotifications.some(
        (notification) =>
          notification.notificationId === updatedNotification.notificationId &&
          !notification.isRead,
      );

      queryClient.setQueryData<NotificationResponse[]>(
        notificationListQueryKey,
        (existingNotifications = []) =>
          existingNotifications.map((notification) =>
            notification.notificationId ===
            updatedNotification.notificationId
              ? updatedNotification
              : notification,
          ),
      );

      if (wasUnread) {
        queryClient.setQueryData<{ unreadCount: number }>(
          notificationCountQueryKey,
          (currentCount) => ({
            unreadCount: Math.max((currentCount?.unreadCount ?? 1) - 1, 0),
          }),
        );
      }
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: notificationApi.markAllAsRead,
    onSuccess: () => {
      queryClient.setQueryData<NotificationResponse[]>(
        notificationListQueryKey,
        (existingNotifications = []) =>
          existingNotifications.map((notification) => ({
            ...notification,
            isRead: true,
          })),
      );

      queryClient.setQueryData<{ unreadCount: number }>(
        notificationCountQueryKey,
        { unreadCount: 0 },
      );
    },
  });

  const handleNotificationClick = (notification: NotificationResponse) => {
    if (!notification.isRead) {
      markAsReadMutation.mutate(notification.notificationId);
    }

    const path = getNotificationPath(notification, userInfo?.role);

    if (path) {
      setOpen(false);
      navigate(path);
    }
  };

  const handleMarkAllAsRead = () => {
    if (unreadCount === 0) return;

    markAllAsReadMutation.mutate();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen && unreadCount > 0) {
      setDismissedUnreadCount(unreadCount);
    }
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="relative size-12 rounded-full"
        >
          <Bell className="size-6" />
          {visibleUnreadCount > 0 ? (
            <span className="absolute right-0 top-0 flex min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-semibold leading-5 text-white">
              {visibleUnreadCount > 99 ? "99+" : visibleUnreadCount}
            </span>
          ) : null}
          <span className="sr-only">Notifications</span>
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-[360px] gap-0 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">Notifications</h2>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0
                ? `${unreadCount} unread`
                : "No unread notifications"}
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={unreadCount === 0 || markAllAsReadMutation.isPending}
            onClick={handleMarkAllAsRead}
          >
            {markAllAsReadMutation.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <CheckCheck className="size-4" />
            )}
            Mark all read
          </Button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2">
          {notificationsQuery.isLoading ? (
            <div className="flex items-center justify-center py-10 text-muted-foreground">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : null}

          {notificationsQuery.isError ? (
            <div className="space-y-3 px-4 py-8 text-center">
              <p className="text-sm font-medium">Could not load notifications</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void notificationsQuery.refetch()}
              >
                Retry
              </Button>
            </div>
          ) : null}

          {!notificationsQuery.isLoading &&
          !notificationsQuery.isError &&
          sortedNotifications.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center text-muted-foreground">
              <Inbox className="size-7" />
              <p className="text-sm font-medium text-foreground">
                No notifications yet
              </p>
            </div>
          ) : null}

          {sortedNotifications.map((notification) => (
            <button
              key={notification.notificationId}
              type="button"
              className={cn(
                "flex w-full gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-muted",
                !notification.isRead && "bg-primary/5",
              )}
              onClick={() => handleNotificationClick(notification)}
            >
              <span
                className={cn(
                  "mt-2 size-2 shrink-0 rounded-full bg-primary",
                  notification.isRead && "bg-transparent",
                )}
              />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-1 text-sm font-medium">
                  {notification.title}
                </span>
                <span className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                  {notification.content}
                </span>
                <span className="mt-2 block text-[11px] text-muted-foreground">
                  {formatNotificationTime(notification.createdAt)}
                </span>
              </span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default NotificationBell;

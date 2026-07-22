import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bell,
  BriefcaseBusiness,
  CheckCheck,
  FolderKanban,
  Inbox,
  Loader2,
  MessageSquareText,
  Scale,
  Sparkles,
  WalletCards,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { notificationQueryKeys } from "@/hooks/useNotificationReads";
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
  if (role === "ADMIN") return ROUTES.ADMIN_PAGE;

  return "";
}

function getNotificationPath(
  notification: NotificationResponse,
  role?: string,
) {
  const dashboardBasePath = getDashboardBasePath(role);

  if (!dashboardBasePath) return "";

  switch (notification.referenceType) {
    case "DISPUTE":
      if (role === "ADMIN") {
        return `${ROUTES.ADMIN_PAGE}/${ROUTES.ADMIN_DISPUTES}`;
      }

      return `${dashboardBasePath}/${ROUTES.DISPUTE_REPORTS}`;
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
        : `${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTINVITATIONS}`;
    case "EXPERT_SERVICE":
      if (role === "ADMIN") {
        return `${ROUTES.ADMIN_PAGE}/${ROUTES.ADMIN_AI_SERVICE_REVIEWS}`;
      }

      return role === "EXPERT"
        ? `${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}`
        : `${ROUTES.CLIENT_PAGE}/${ROUTES.MYAISERVICES}`;
    case "WITHDRAW":
      return role === "ADMIN"
        ? `${ROUTES.ADMIN_PAGE}/${ROUTES.ADMIN_WITHDRAWAL_REQUESTS}`
        : `${dashboardBasePath}/${ROUTES.WALLET}`;
    case "NONE":
      if (role === "EXPERT") {
        return `${ROUTES.EXPERT_PAGE}/${ROUTES.EXPERT_VERIFICATION}`;
      }

      return role === "ADMIN"
        ? `${ROUTES.ADMIN_PAGE}/${ROUTES.ADMIN_EXPERT_VERIFICATIONS}`
        : dashboardBasePath;
    default:
      return "";
  }
}

function getNotificationIcon(notification: NotificationResponse) {
  switch (notification.referenceType) {
    case "CONVERSATION":
      return MessageSquareText;
    case "PROJECT":
    case "DELIVERABLE":
    case "ESCROW":
      return FolderKanban;
    case "DISPUTE":
      return Scale;
    case "APPLICATION":
    case "JOB_POST":
      return BriefcaseBusiness;
    case "EXPERT_SERVICE":
      return Sparkles;
    case "WITHDRAW":
      return WalletCards;
    default:
      return Bell;
  }
}

function formatNotificationTime(createdAt: string) {
  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("vi-VN", {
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
      queryClient.setQueryData<{ unreadCount: number }>(
          notificationQueryKeys.sidebarUnreadCount,
          (currentCount) => ({
            unreadCount: Math.max((currentCount?.unreadCount ?? 1) - 1, 0),
          }),
        );
        queryClient.setQueryData<NotificationResponse[]>(
          notificationQueryKeys.sidebarUnread,
          (existingNotifications = []) =>
            existingNotifications.filter(
              (notification) =>
                notification.notificationId !==
                updatedNotification.notificationId,
            ),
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
      queryClient.setQueryData<{ unreadCount: number }>(
        notificationQueryKeys.sidebarUnreadCount,
        { unreadCount: 0 },
      );
      queryClient.setQueryData<NotificationResponse[]>(
        notificationQueryKeys.sidebarUnread,
        [],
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

    if (nextOpen && unreadCount > 0 && !markAllAsReadMutation.isPending) {
      markAllAsReadMutation.mutate();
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
          {unreadCount > 0 ? (
            <span className="absolute right-0 top-0 flex min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-semibold leading-5 text-white">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          ) : null}
          <span className="sr-only">Thông báo</span>
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-[min(26rem,calc(100vw-2rem))] gap-0 overflow-hidden rounded-lg p-0">
        <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
          <div>
            <h2 className="text-sm font-extrabold text-foreground">
              Thông báo
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {unreadCount > 0
                ? `${unreadCount} unread`
                : "Không có thông báo chưa đọc"}
            </p>
          </div>

          {unreadCount > 0 ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={markAllAsReadMutation.isPending}
              onClick={handleMarkAllAsRead}
            >
              {markAllAsReadMutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <CheckCheck className="size-4" />
              )}
              Đánh dấu tất cả là đã đọc
            </Button>
          ) : null}
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2">
          {notificationsQuery.isLoading ? (
            <div className="flex items-center justify-center py-10 text-muted-foreground">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : null}

          {notificationsQuery.isError ? (
            <div className="space-y-3 px-4 py-8 text-center">
              <p className="text-sm font-medium">Không thể tải thông báo</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void notificationsQuery.refetch()}
              >
                Thử lại
              </Button>
            </div>
          ) : null}

          {!notificationsQuery.isLoading &&
          !notificationsQuery.isError &&
          sortedNotifications.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center text-muted-foreground">
              <Inbox className="size-7" />
              <p className="text-sm font-medium text-foreground">
                Chưa có thông báo
              </p>
            </div>
          ) : null}

          {sortedNotifications.map((notification) => {
            const Icon = getNotificationIcon(notification);

            return (
              <button
                key={notification.notificationId}
                type="button"
                className={cn(
                  "flex w-full gap-3 rounded-md border border-transparent px-3 py-3 text-left transition-colors hover:border-border hover:bg-muted",
                  !notification.isRead && "border-primary/20 bg-primary/5",
                )}
                onClick={() => handleNotificationClick(notification)}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground",
                    !notification.isRead && "bg-primary text-primary-foreground",
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-2">
                    <span className="line-clamp-1 text-sm font-extrabold text-foreground">
                      {notification.title}
                    </span>
                    {!notification.isRead ? (
                      <span className="mt-0.5 shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                        Tạo mới
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {notification.content}
                  </span>
                  <span className="mt-2 block text-[11px] font-medium text-muted-foreground">
                    {formatNotificationTime(notification.createdAt)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default NotificationBell;

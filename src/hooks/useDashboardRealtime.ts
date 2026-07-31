import { Client } from "@stomp/stompjs";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import SockJS from "sockjs-client";

import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { clearConversationUnreadCount } from "@/hooks/useConversations";
import { adminDisputesQueryKey, myDisputesQueryKey } from "@/hooks/useDisputes";
import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import { myPurchasedAIServicesQueryKey } from "@/hooks/useMyPurchasedAIServices";
import { notificationQueryKeys } from "@/hooks/useNotificationReads";
import {
  projectDeliverablesQueryKey,
  projectDetailQueryKey,
  projectMilestoneQueryKey,
} from "@/hooks/useProjectWorkspace";
import { getWebSocketUrl } from "@/configs/getWebSocketUrl";
import { walletQueryKeys } from "@/hooks/useWalletDashboard";
import type { MessageResponse } from "@/types/message.type";
import type {
  NotificationResponse,
  ReferenceType,
} from "@/types/notification.type";
import { getAccessToken } from "@/utils/authSession";

const notificationsQueryKey = (userId: number) =>
  ["notifications", "my", userId] as const;

const unreadCountQueryKey = (userId: number) =>
  ["notifications", "my", "unread-count", userId] as const;

type DashboardRealtimeRole = "CLIENT" | "EXPERT" | "ADMIN";

type RealtimeEvent = {
  eventType?: string | null;
  referenceType?: ReferenceType | null;
  referenceId?: number | null;
  userId?: number | null;
  projectId?: number | null;
  walletId?: number | null;
  conversationId?: number | null;
  message?: string | null;
};

type UseDashboardRealtimeOptions = {
  enabled?: boolean;
  role?: DashboardRealtimeRole;
  userId?: number;
};

const sortNotifications = (notifications: NotificationResponse[]) =>
  [...notifications].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

const parseSocketBody = <T>(body: string): T | null => {
  try {
    return JSON.parse(body) as T;
  } catch {
    return null;
  }
};

const isNotificationResponse = (
  value: unknown,
): value is NotificationResponse => {
  if (!value || typeof value !== "object") return false;

  return typeof (value as NotificationResponse).notificationId === "number";
};

const isMessageResponse = (value: unknown): value is MessageResponse => {
  if (!value || typeof value !== "object") return false;

  return typeof (value as MessageResponse).conversationId === "number";
};

export const useDashboardRealtime = ({
  enabled = true,
  role,
  userId,
}: UseDashboardRealtimeOptions) => {
  const queryClient = useQueryClient();
  const stompRef = useRef<Client | null>(null);

  useEffect(() => {
    const token = getAccessToken();

    if (!enabled || !userId || !token) return;

    const invalidateNotifications = () => {
      queryClient.invalidateQueries({
        queryKey: notificationsQueryKey(userId),
      });
      queryClient.invalidateQueries({
        queryKey: unreadCountQueryKey(userId),
      });
      queryClient.invalidateQueries({
        queryKey: notificationQueryKeys.sidebarUnreadCount,
      });
      queryClient.invalidateQueries({
        queryKey: notificationQueryKeys.sidebarUnread,
      });
    };

    const invalidateConversations = (conversationId?: number | null) => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });

      if (conversationId) {
        queryClient.invalidateQueries({
          queryKey: ["conversation-messages", conversationId],
        });
      }
    };

    const invalidateProjects = (projectId?: number | null) => {
      queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
      queryClient.invalidateQueries({ queryKey: ["client-invitations"] });
      queryClient.invalidateQueries({ queryKey: ["expert-invitations"] });
      queryClient.invalidateQueries({ queryKey: ["my-job-posts"] });

      if (projectId) {
        queryClient.invalidateQueries({
          queryKey: projectDetailQueryKey(projectId),
        });
        queryClient.invalidateQueries({
          queryKey: projectMilestoneQueryKey(projectId),
        });
        queryClient.invalidateQueries({
          queryKey: projectDeliverablesQueryKey(projectId),
        });
      }
    };

    const invalidateWallet = () => {
      queryClient.invalidateQueries({ queryKey: walletQueryKeys.myWallet });
      queryClient.invalidateQueries({
        queryKey: walletQueryKeys.transactions,
      });
      queryClient.invalidateQueries({
        queryKey: walletQueryKeys.bankAccount,
      });
    };

    const invalidateWithdrawals = () => {
      queryClient.invalidateQueries({
        queryKey: ["wallet", "withdrawal-requests"],
      });
    };

    const invalidateAdminReviews = () => {
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      queryClient.invalidateQueries({
        queryKey: ["admin", "expert-verifications", "đã gửi"],
      });
      queryClient.invalidateQueries({
        queryKey: ["admin", "ai-service-reviews"],
      });
    };

    const invalidateAIServiceReviews = () => {
      queryClient.invalidateQueries({ queryKey: ["my-ai-services"] });
      queryClient.invalidateQueries({ queryKey: myPurchasedAIServicesQueryKey });
      queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all });
      queryClient.invalidateQueries({
        queryKey: ["admin", "ai-service-reviews"],
      });
    };

    const handleRealtimeEvent = (event: RealtimeEvent | null) => {
      if (!event) return;

      const eventType = event.eventType ?? "";
      const referenceType = event.referenceType;
      const projectId = event.projectId ?? event.referenceId;
      const walletId = event.walletId ?? event.referenceId;
      const conversationId = event.conversationId ?? event.referenceId;

      if (
        referenceType === "CONVERSATION" &&
        eventType === "CONVERSATION_READ" &&
        conversationId
      ) {
        void clearConversationUnreadCount(queryClient, conversationId);
      } else if (referenceType === "CONVERSATION") {
        invalidateConversations(conversationId);
      }

      if (referenceType === "DISPUTE" || eventType.includes("DISPUTE")) {
        invalidateProjects(event.projectId);
        queryClient.invalidateQueries({ queryKey: adminDisputesQueryKey });
        queryClient.invalidateQueries({ queryKey: myDisputesQueryKey });
      }

      if (
        referenceType === "PROJECT" ||
        referenceType === "DELIVERABLE" ||
        referenceType === "ESCROW" ||
        eventType.includes("PROJECT") ||
        eventType.includes("MILESTONE")
      ) {
        invalidateProjects(projectId);
      }

      if (referenceType === "INVITATION" || eventType.includes("INVITATION")) {
        invalidateProjects(projectId);
      }

      if (referenceType === "APPLICATION") {
        queryClient.invalidateQueries({ queryKey: ["my-job-posts"] });
      }

      if (
        referenceType === "EXPERT_SERVICE" ||
        eventType.includes("EXPERT_SERVICE")
      ) {
        invalidateAIServiceReviews();
      }

      if (referenceType === "NONE" || eventType.includes("SYSTEM")) {
        queryClient.invalidateQueries({ queryKey: ["expert-profile"] });
      }

      if (
        referenceType === "WITHDRAW" ||
        eventType.includes("WALLET") ||
        eventType.includes("WITHDRAWAL") ||
        eventType.includes("ESCROW_RELEASED")
      ) {
        invalidateWallet();
      }

      if (
        role === "ADMIN" ||
        referenceType === "WITHDRAW" ||
        eventType.includes("WITHDRAWAL")
      ) {
        invalidateWithdrawals();
      }

      if (role === "ADMIN") {
        invalidateAdminReviews();
      }

      if (walletId) {
        queryClient.invalidateQueries({ queryKey: ["wallet", walletId] });
      }
    };

    const handleMessage = (message: MessageResponse) => {
      invalidateConversations(message.conversationId);
    };

    const handleNotification = (notification: NotificationResponse) => {
      if (notification.userId !== userId) return;

      let shouldIncreaseUnreadCount = false;

      queryClient.setQueryData<NotificationResponse[]>(
        notificationsQueryKey(userId),
        (currentNotifications = []) => {
          const existingNotification = currentNotifications.find(
            (item) => item.notificationId === notification.notificationId,
          );

          shouldIncreaseUnreadCount =
            !existingNotification && !notification.isRead;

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

      const shouldShowToast = shouldIncreaseUnreadCount;

      if (shouldIncreaseUnreadCount) {
        const increaseUnread = (currentCount?: { unreadCount: number }) => ({
          unreadCount: (currentCount?.unreadCount ?? 0) + 1,
        });

        queryClient.setQueryData<{ unreadCount: number }>(
          unreadCountQueryKey(userId),
          increaseUnread,
        );
        queryClient.setQueryData<{ unreadCount: number }>(
          notificationQueryKeys.sidebarUnreadCount,
          increaseUnread,
        );
        queryClient.setQueryData<NotificationResponse[]>(
          notificationQueryKeys.sidebarUnread,
          (currentNotifications = []) => {
            if (
              currentNotifications.some(
                (item) => item.notificationId === notification.notificationId,
              )
            ) {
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
      }

      handleRealtimeEvent({
        eventType: notification.notificationType,
        referenceType: notification.referenceType,
        referenceId: notification.referenceId,
        userId: notification.userId,
      });

      if (shouldShowToast) {
        toast.info(`${notification.title}: ${notification.content}`, {
          toastId: `notification-${notification.notificationId}`,
        });
      }

      invalidateNotifications();
    };

    const stomp = new Client({
      webSocketFactory: () => new SockJS(getWebSocketUrl()),
      connectHeaders: {
        Authorization: token ? `Bearer ${token}` : "",
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        stomp.subscribe("/user/queue/notifications", (frame) => {
          const payload = parseSocketBody<unknown>(frame.body);

          if (isNotificationResponse(payload)) {
            handleNotification(payload);
          }
        });

        stomp.subscribe("/user/queue/messages", (frame) => {
          const payload = parseSocketBody<unknown>(frame.body);

          if (isMessageResponse(payload)) {
            handleMessage(payload);
          }
        });

        stomp.subscribe("/user/queue/dashboard", (frame) => {
          handleRealtimeEvent(parseSocketBody<RealtimeEvent>(frame.body));
        });

        stomp.subscribe("/user/queue/projects", (frame) => {
          handleRealtimeEvent(parseSocketBody<RealtimeEvent>(frame.body));
        });

        stomp.subscribe("/user/queue/wallet", (frame) => {
          handleRealtimeEvent(parseSocketBody<RealtimeEvent>(frame.body));
        });

        if (role === "ADMIN") {
          stomp.subscribe("/topic/admin/withdrawals", (frame) => {
            handleRealtimeEvent(parseSocketBody<RealtimeEvent>(frame.body));
          });
          stomp.subscribe("/topic/admin/disputes", (frame) => {
            handleRealtimeEvent(parseSocketBody<RealtimeEvent>(frame.body));
          });
          stomp.subscribe("/topic/admin/dashboard", (frame) => {
            handleRealtimeEvent(parseSocketBody<RealtimeEvent>(frame.body));
          });
        }
      },
      onStompError: (frame) => {
        console.error("STOMP error:", frame);
      },
    });

    stomp.activate();
    stompRef.current = stomp;

    return () => {
      void stomp.deactivate();
      stompRef.current = null;
    };
  }, [enabled, queryClient, role, userId]);
};

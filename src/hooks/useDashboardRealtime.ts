import { Client } from "@stomp/stompjs";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import SockJS from "sockjs-client";

import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import { walletQueryKeys } from "@/hooks/useWalletDashboard";
import type { MessageResponse } from "@/types/message.type";
import type { NotificationResponse } from "@/types/notification.type";
import type { ProjectCard } from "@/types/project.type";

const getSocketUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL as string;

  return apiUrl.replace(/\/api\/?$/, "") + "/ws";
};

type UseDashboardRealtimeOptions = {
  enabled?: boolean;
  userId?: number;
};

export const useDashboardRealtime = ({
  enabled = true,
  userId,
}: UseDashboardRealtimeOptions) => {
  const queryClient = useQueryClient();
  const stompRef = useRef<Client | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!enabled || !userId || !token) return;

    const stomp = new Client({
      webSocketFactory: () => new SockJS(getSocketUrl()),
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
      onConnect: () => {
        stomp.subscribe(`/topic/users/${userId}/messages`, (frame) => {
          const message = JSON.parse(frame.body) as MessageResponse;
          queryClient.invalidateQueries({ queryKey: ["conversations"] });
          queryClient.invalidateQueries({
            queryKey: ["conversation-messages", message.conversationId],
          });
          toast.info(`New message from ${message.senderName}: ${message.content}`, {
            toastId: `message-${message.messageId}`,
          });
        });

        stomp.subscribe(`/topic/users/${userId}/projects`, () => {
          queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
          queryClient.invalidateQueries({ queryKey: ["client-invitations"] });
          queryClient.invalidateQueries({ queryKey: ["expert-invitations"] });
          queryClient.invalidateQueries({ queryKey: ["my-job-posts"] });
        });

        stomp.subscribe(`/topic/users/${userId}/notifications`, (frame) => {
          const notification = JSON.parse(
            frame.body,
          ) as NotificationResponse;

          queryClient.invalidateQueries({
            queryKey: ["notifications", "my", userId],
          });
          queryClient.invalidateQueries({
            queryKey: ["notifications", "my", "unread-count", userId],
          });
          queryClient.invalidateQueries({
            queryKey: ["notifications", "my", "unread-count", "sidebar"],
          });

          if (notification.referenceType === "CONVERSATION") {
            queryClient.invalidateQueries({ queryKey: ["conversations"] });
            if (notification.referenceId) {
              queryClient.invalidateQueries({
                queryKey: ["conversation-messages", notification.referenceId],
              });
            }
          }

          queryClient.invalidateQueries({ queryKey: ["conversations"] });
          queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
          queryClient.invalidateQueries({ queryKey: walletQueryKeys.myWallet });
          queryClient.invalidateQueries({
            queryKey: walletQueryKeys.transactions,
          });
        });
      },
    });

    stomp.activate();
    stompRef.current = stomp;

    return () => {
      void stomp.deactivate();
      stompRef.current = null;
    };
  }, [enabled, queryClient, userId]);
};

export type ProjectRealtimeEvent = {
  eventType: string;
  projectId?: number;
  invitationId?: number;
  project?: ProjectCard;
};

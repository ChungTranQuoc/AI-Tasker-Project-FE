import { Client } from "@stomp/stompjs";
import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";

import { getWebSocketUrl } from "@/configs/getWebSocketUrl";
import type { NotificationResponse } from "@/types/notification.type";
import { getAccessToken } from "@/utils/authSession";

type UseStompNotificationsOptions = {
  userId?: number;
  enabled?: boolean;
  onNotification: (notification: NotificationResponse) => void;
};

const getSocketUrl = () => {
  return getWebSocketUrl();
};

export function useStompNotifications({
  userId,
  enabled = true,
  onNotification,
}: UseStompNotificationsOptions) {
  const stompRef = useRef<Client | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const token = getAccessToken();

    if (!enabled || !userId || !token) return;

    const stomp = new Client({
      webSocketFactory: () => new SockJS(getSocketUrl()),
      connectHeaders: {
        Authorization: token ? `Bearer ${token}` : "",
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        setIsConnected(true);

        stomp.subscribe(`/topic/users/${userId}/notifications`, (frame) => {
          const notification = JSON.parse(
            frame.body,
          ) as NotificationResponse;

          onNotification(notification);
        });
      },
      onDisconnect: () => {
        setIsConnected(false);
      },
      onStompError: (frame) => {
        console.error("STOMP error:", frame);
        setIsConnected(false);
      },
      onWebSocketClose: () => {
        setIsConnected(false);
      },
    });

    stomp.activate();
    stompRef.current = stomp;

    return () => {
      setIsConnected(false);
      void stomp.deactivate();
      stompRef.current = null;
    };
  }, [enabled, onNotification, userId]);

  return {
    isConnected,
  };
}

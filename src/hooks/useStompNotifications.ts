import { Client } from "@stomp/stompjs";
import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";

import type { NotificationResponse } from "@/types/notification.type";
import { getAccessToken } from "@/utils/authSession";

type UseStompNotificationsOptions = {
  userId?: number;
  enabled?: boolean;
  onNotification: (notification: NotificationResponse) => void;
};

const getSocketUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL as string;

  return apiUrl.replace(/\/api\/?$/, "") + "/ws";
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
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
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
      onStompError: () => {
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

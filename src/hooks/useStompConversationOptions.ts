import type {
  MessageResponse,
  ReadReceiptResponse,
} from "@/types/message.type";
import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

type UseStompConversationOptions = {
  conversationId?: number;
  onMessage: (message: MessageResponse) => void;
  onReadReceipt?: (receipt: ReadReceiptResponse) => void;
};

const getSocketUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL as string;

  //nếu VITE_API_URL = http://localhost:8080/api
  //thì Wedsocket URL phải là http://localhost:8080/api/ws
  return apiUrl.replace(/\/api\/?$/, "") + "/ws";
};

export const useStompConversation = ({
  conversationId,
  onMessage,
  onReadReceipt,
}: UseStompConversationOptions) => {
  const stompRef = useRef<Client | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!conversationId) return;

    const token = localStorage.getItem("accessToken");
    const stomp = new Client({
      webSocketFactory: () => new SockJS(getSocketUrl()),

      // Backend WebSocketAuthChannelInterceptor đọc Authorization ở frame CONNECT.
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },

      reconnectDelay: 5000,

      onConnect: () => {
        setIsConnected(true);

        //Nhận message mới của conversation hiện tại.
        stomp.subscribe(`/topic/conversations/${conversationId}`, (frame) => {
          const message = JSON.parse(frame.body) as MessageResponse;
          onMessage(message);

          //Nếu user đang mở đúng phòng chat, báo backend mark read

          stomp.publish({
            destination: "/app/conversations/read",
            body: JSON.stringify({ conversationId }),
          });
        });

        //stomp nhận receipt để hiện "seen"
        stomp.subscribe(
          `/topic/conversations/${conversationId}/read`,
          (frame) => {
            const receipt = JSON.parse(frame.body) as ReadReceiptResponse;
            onReadReceipt?.(receipt);
          },
        );
      },

      onDisconnect: () => {
        setIsConnected(false);
      },
    });

    stomp.activate();
    stompRef.current = stomp;

    return () => {
      setIsConnected(false);
      void stomp.deactivate();
    };
  }, [conversationId, onMessage, onReadReceipt]);

  const sendMessage = (content: string) => {
    if (!conversationId || !stompRef.current?.connected) return;

    //Không tự ý add mesage ở đây
    //Chờ backend save xong rồi broardcast lại để tránh duplicate
    stompRef.current.publish({
      destination: "/app/messages/send",
      body: JSON.stringify({
        conversationId,
        content,
      }),
    });
  };
  return {
    isConnected,
    sendMessage,
  };
};

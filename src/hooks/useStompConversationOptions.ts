import type {
  MessageResponse,
  ReadReceiptResponse,
} from "@/types/message.type";
import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { getAccessToken } from "@/utils/authSession";

type UseStompConversationOptions = {
  conversationId?: number;
  onMessage: (message: MessageResponse) => void;
  onReadReceipt?: (receipt: ReadReceiptResponse) => void;
};

const getSocketUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL as string;

  // Nếu VITE_API_URL là http://localhost:8080/api,
  // WebSocket URL phải là http://localhost:8080/ws.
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

    const token = getAccessToken();
    const stomp = new Client({
      webSocketFactory: () => new SockJS(getSocketUrl()),

      // BE WebSocketAuthChannelInterceptor đọc Authorization từ frame CONNECT.
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },

      reconnectDelay: 5000,

      onConnect: () => {
        setIsConnected(true);

        // Nhận tin nhắn mới của conversation hiện tại.
        stomp.subscribe(`/topic/conversations/${conversationId}`, (frame) => {
          const message = JSON.parse(frame.body) as MessageResponse;
          onMessage(message);

          // Nếu user đang mở phòng chat này, báo BE đánh dấu đã đọc.
          stomp.publish({
            destination: "/app/conversations/read",
            body: JSON.stringify({ conversationId }),
          });
        });

        // Nhận read receipt để UI hiển thị trạng thái đã xem.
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

    // Không tự thêm tin nhắn ở đây.
    // Chờ BE lưu xong rồi broadcast lại để tránh trùng tin nhắn.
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

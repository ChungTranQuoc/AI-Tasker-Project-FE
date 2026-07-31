import { MessageSquare, Search, Send } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import {
  clearConversationUnreadCount,
  useConversations,
} from "@/hooks/useConversations";
import {
  type FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ConversationResponse,
  MessageResponse,
  ReadReceiptResponse,
} from "@/types/message.type";
import { useConversationMessages } from "@/hooks/useConversationMessages";
import { getOtherAvatarUrl, getOtherName } from "@/utils/getOthername";
import { ROUTES } from "@/models/routePath";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { getFallBack } from "@/utils/getFallBack";
import { useStompConversation } from "@/hooks/useStompConversationOptions";
import { Button } from "./ui/button";
import { messageApi } from "@/services/messagesApi";
import { getApiErrorMessage } from "@/utils/apiErrorMessage";

type ConversationGroup = {
  conversationId: number;
  unreadCount: number;
  selectedConversationUnreadCount: number;
  selectedConversationUpdatedAt?: string | null;
  displayName: string;
  avatarUrl?: string | null;
  conversationType: string;
  updatedAt?: string | null;
};

const getConversationTimestamp = (conversation: ConversationResponse) =>
  conversation.updateAt ??
  conversation.convertedToProjectAt ??
  conversation.createAt ??
  null;

const getTimestampValue = (value?: string | null) =>
  value ? new Date(value).getTime() : 0;

const conversationTypeLabels: Record<string, string> = {
  APPLICATION: "Ứng tuyển",
  PROJECT: "Dự án",
};

function MessagesForm() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentUser = useSelector((state: RootState) => state.currentUser);

  const selectedConversationId = conversationId
    ? Number(conversationId)
    : undefined;

  const { data: conversations = [], isLoading } = useConversations();
  // Lấy lịch sử chat của conversation đang chọn.
  const {
    data: historyMessages = [],
    dataUpdatedAt: historyUpdatedAt,
    isFetchedAfterMount: isHistoryFetchedAfterMount,
    isSuccess: isHistoryLoaded,
  } = useConversationMessages(selectedConversationId);

  const [text, setText] = useState("");
  const [conversationSearch, setConversationSearch] = useState("");
  const [receipt, setReceipt] = useState<ReadReceiptResponse | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);




  const messagesRoot =
    currentUser?.role === "EXPERT"
      ? `${ROUTES.EXPERT_PAGE}/${ROUTES.MESSAGES}`
      : `${ROUTES.CLIENT_PAGE}/${ROUTES.MESSAGES}`;

  const selectedConversation = useMemo(
    () =>
      conversations.find(
        (item) => item.conversationId === selectedConversationId,
      ),
    [conversations, selectedConversationId],
  );

  const groupedConversations = useMemo<ConversationGroup[]>(() => {
    const map = new Map<number, ConversationGroup>();

    conversations.forEach((conversation) => {
      const otherUserId =
        conversation.clientId === currentUser?.userId
          ? conversation.expertId
          : conversation.clientId;
      const displayName = getOtherName(conversation, currentUser?.userId);
      const avatarUrl = getOtherAvatarUrl(conversation, currentUser?.userId);
      const unreadCount = conversation.unreadCount ?? 0;
      const updatedAt = getConversationTimestamp(conversation);

      const existing = map.get(otherUserId);

      if (!existing) {
        map.set(otherUserId, {
          conversationId: conversation.conversationId,
          unreadCount,
          selectedConversationUnreadCount: unreadCount,
          selectedConversationUpdatedAt: updatedAt,
          displayName,
          avatarUrl,
          conversationType: conversation.conversationType,
          updatedAt,
        });
        return;
      }

      const isLatestGroupConversation =
        getTimestampValue(updatedAt) >= getTimestampValue(existing.updatedAt);
      const isNewerSelectedConversation =
        getTimestampValue(updatedAt) >=
        getTimestampValue(existing.selectedConversationUpdatedAt);
      const shouldSelectConversation =
        unreadCount > 0
          ? existing.selectedConversationUnreadCount === 0 ||
            isNewerSelectedConversation
          : existing.selectedConversationUnreadCount === 0 &&
            isNewerSelectedConversation;

      map.set(otherUserId, {
        conversationId: shouldSelectConversation
          ? conversation.conversationId
          : existing.conversationId,
        unreadCount: existing.unreadCount + unreadCount,
        selectedConversationUnreadCount: shouldSelectConversation
          ? unreadCount
          : existing.selectedConversationUnreadCount,
        selectedConversationUpdatedAt: shouldSelectConversation
          ? updatedAt
          : existing.selectedConversationUpdatedAt,
        displayName: isLatestGroupConversation
          ? displayName
          : existing.displayName,
        avatarUrl: isLatestGroupConversation ? avatarUrl : existing.avatarUrl,
        conversationType: isLatestGroupConversation
          ? conversation.conversationType
          : existing.conversationType,
        updatedAt: isLatestGroupConversation ? updatedAt : existing.updatedAt,
      });
    });

    return [...map.values()].sort((a, b) => {
      return getTimestampValue(b.updatedAt) - getTimestampValue(a.updatedAt);
    });
  }, [conversations, currentUser?.userId]);

  const filteredGroupedConversations = useMemo(() => {
    const keyword = conversationSearch.trim().toLowerCase();

    if (!keyword) {
      return groupedConversations;
    }

    return groupedConversations.filter((conversation) =>
      conversation.displayName.toLowerCase().includes(keyword),
    );
  }, [conversationSearch, groupedConversations]);

  useEffect(() => {
    if (!selectedConversationId && groupedConversations.length > 0)
      navigate(`${messagesRoot}/${groupedConversations[0].conversationId}`, {
        replace: true, // Thay URL hiện tại, không thêm lịch sử mới vào nút Back.
      });
  }, [groupedConversations, messagesRoot, navigate, selectedConversationId]);

  const clearConversationUnread = useCallback(
    (readConversationId: number) => {
      void clearConversationUnreadCount(queryClient, readConversationId);
    },
    [queryClient],
  );

  // The history endpoint marks received messages as read. Keep the shared
  // conversations cache in sync so both this list and the sidebar update.
  useEffect(() => {
    if (
      !selectedConversationId ||
      !isHistoryLoaded ||
      !isHistoryFetchedAfterMount
    ) {
      return;
    }

    clearConversationUnread(selectedConversationId);
  }, [
    clearConversationUnread,
    historyUpdatedAt,
    isHistoryFetchedAfterMount,
    isHistoryLoaded,
    selectedConversationId,
  ]);

  // Tin nhắn mới nhận từ WebSocket sẽ được lưu vào state này.
  const [liveMessages, setLiveMessages] = useState<MessageResponse[]>([]);

  // Gộp tin nhắn lịch sử và tin nhắn realtime thành một mảng.
  const currentMessages = useMemo(() => {
    const messagesById = new Map<number, MessageResponse>();

    [...historyMessages, ...liveMessages]
      .filter((message) => message.conversationId === selectedConversationId)
      .forEach((message) => {
        messagesById.set(message.messageId, message);
      });

    return [...messagesById.values()].sort(
      (a, b) => new Date(a.sendAt).getTime() - new Date(b.sendAt).getTime(),
    );
  }, [historyMessages, liveMessages, selectedConversationId]);

  // Lấy tin nhắn cuối cùng do user đang đăng nhập gửi.
  const lastownMessage = [...currentMessages]
    .reverse()
    .find((item) => item.senderId === currentUser?.userId);

  const shouldShowSeen =
    !!lastownMessage &&
    !!receipt &&
    receipt.conversationId === selectedConversationId &&
    receipt.readerId !== currentUser?.userId &&
    new Date(receipt.readAt).getTime() >=
      new Date(lastownMessage.sendAt).getTime();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [currentMessages.length, shouldShowSeen]);

  // Hàm xử lý khi WebSocket gửi về tin nhắn mới.
  // Nếu tin nhắn đã tồn tại thì không thêm lại.
  const handleIncomingMessage = useCallback(
    (message: MessageResponse) => {
      setLiveMessages((prev) => {
        const existed = prev.some(
          (item) => item.messageId === message.messageId,
        );
        return existed ? prev : [...prev, message];
      });
    },
    [],
  );

  // Xử lý trạng thái đã xem.
  const handleReadReceipt = useCallback(
    (nextReceipt: ReadReceiptResponse) => {
      setReceipt(nextReceipt);

      if (nextReceipt.readerId === currentUser?.userId) {
        clearConversationUnread(nextReceipt.conversationId);
      }
    },
    [clearConversationUnread, currentUser?.userId],
  );

  const { isConnected } = useStompConversation({
    conversationId: selectedConversationId,
    onMessage: handleIncomingMessage,
    onReadReceipt: handleReadReceipt,
  });

  const sendMessageMutation = useMutation({
    mutationFn: messageApi.sendMessage,
    onSuccess: (message) => {
      handleIncomingMessage(message);
      setText("");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Không thể gửi tin nhắn"));
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const content = text.trim();
    if (!content || !selectedConversationId) return;

    setReceipt(null);
    sendMessageMutation.mutate({
      conversationId: selectedConversationId,
      content,
    });
  };

  return (
    <Card className="grid h-[calc(100vh-120px)] min-h-0 overflow-hidden lg:grid-cols-[340px_1fr]">
      <aside className="border-r bg-muted/20">
        <div className="border-b p-4">
          <h1 className="text-xl font-bold">Tin nhắn</h1>

          <div className="mt-4 flex items-center gap-2 rounded-lg border bg-background px-3">
            <Search className="size-4 text-muted-foreground" />
            <Input
              value={conversationSearch}
              onChange={(event) => setConversationSearch(event.target.value)}
              placeholder="Tìm cuộc trò chuyện"
              className="border-0 px-0 shadow-none focus-visible:ring-0"
            />
          </div>
        </div>

        <div className="h-full overflow-y-auto p-3">
          {isLoading ? (
            <p className="p-3 text-sm text-muted-foreground">Đang tải...</p>
          ) : conversations.length === 0 ? (
            <p className="p-3 text-sm text-muted-foreground">
              Chưa có cuộc trò chuyện
            </p>
          ) : filteredGroupedConversations.length === 0 ? (
            <p className="p-3 text-sm text-muted-foreground">
              Không tìm thấy cuộc trò chuyện
            </p>
          ) : (
            filteredGroupedConversations.map((item) => {
              const hasUnread = item.unreadCount > 0;

              return (
                <NavLink
                  key={item.conversationId}
                  to={`${messagesRoot}/${item.conversationId}`}
                  className={({ isActive }) =>
                    [
                      "flex gap-3 rounded-lg p-3 transition",
                      isActive ? "bg-muted" : "hover:bg-muted/70",
                    ].join(" ")
                  }
                >
                  <Avatar size="lg">
                    <AvatarImage src={item.avatarUrl ?? ""} alt={item.displayName} />
                    <AvatarFallback>
                      {getFallBack(item.displayName)}
                    </AvatarFallback>
                    {hasUnread ? (
                      <span className="absolute -right-1 -top-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold leading-4 text-white ring-2 ring-background">
                        {item.unreadCount > 9 ? "9+" : item.unreadCount}
                      </span>
                    ) : null}
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {item.displayName}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {conversationTypeLabels[item.conversationType] ??
                        "Cuộc trò chuyện"}
                    </p>
                  </div>
                </NavLink>
              );
            })
          )}
        </div>
      </aside>

      <section className="flex min-h-0 min-w-0 flex-col">
        {selectedConversation ? (
          <>
            <header className="flex items-center gap-3 border-b p-4">
              <Avatar size="lg">
                <AvatarImage
                  src={
                    getOtherAvatarUrl(
                      selectedConversation,
                      currentUser?.userId,
                    ) ?? ""
                  }
                  alt={getOtherName(selectedConversation, currentUser?.userId)}
                />
                <AvatarFallback>
                  {getFallBack(
                    getOtherName(selectedConversation, currentUser?.userId),
                  )}
                </AvatarFallback>
              </Avatar>

              <div>
                <p className="font-semibold">
                  {getOtherName(selectedConversation, currentUser?.userId)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isConnected ? "Đang hoạt động" : "Đang kết nối..."}
                </p>
              </div>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto p-6">
              <div className="mx-auto flex max-w-8xl flex-col gap-4">
                {currentMessages.map((item) => {
                  const isMine = item.senderId === currentUser?.userId;

                  return (
                    <div
                      key={item.messageId}
                      className={
                        isMine ? "flex justify-end" : "flex justify-start"
                      }
                    >
                      <div
                        className={[
                          "max-w-[75%] rounded-lg px-4 py-3 text-sm leading-6",
                          isMine
                            ? "bg-primary text-primary-foreground"
                            : "border bg-muted/40 text-foreground",
                        ].join(" ")}
                      >
                        {item.content}
                      </div>
                    </div>
                  );
                })}

                {shouldShowSeen && (
                  <p className="text-right text-xs text-muted-foreground">
                    Đã xem
                  </p>
                )}
                <div ref={messagesEndRef}/>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex gap-3 border-t p-4">
              <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Nhập tin nhắn..."
                disabled={sendMessageMutation.isPending}
                className="h-11 rounded-full"
              />

              <Button
                type="submit"
                size="icon"
                disabled={!text.trim() || sendMessageMutation.isPending}
                className="size-11 rounded-full"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-muted-foreground">
            <MessageSquare className="mb-3 size-10" />
            <p>Chọn một cuộc trò chuyện để bắt đầu nhắn tin</p>
          </div>
        )}
      </section>
    </Card>
  );
}

export default MessagesForm;

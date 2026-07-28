import { type FormEvent, useEffect, useRef } from "react";
import { MessageSquare, Send } from "lucide-react";

import { EmptyInline } from "@/components/projects/workspace/WorkspaceEmptyState";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { MessageResponse } from "@/types/message.type";
import { getFallBack } from "@/utils/getFallBack";

type ProjectMessagesCardProps = {
  conversationName?: string | null;
  currentUserId?: number;
  messages: MessageResponse[];
  value: string;
  isLoading: boolean;
  isConnected: boolean;
  isSending: boolean;
  hasConversation: boolean;
  isLocked?: boolean;
  lockMessage?: string;
  onValueChange: (value: string) => void;
  onSubmit: () => void;
};

const ProjectMessagesCard = ({
  conversationName,
  currentUserId,
  messages,
  value,
  isLoading,
  isConnected,
  isSending,
  hasConversation,
  isLocked = false,
  lockMessage = "Tính năng nhắn tin đang tạm dừng cho dự án này.",
  onValueChange,
  onSubmit,
}: ProjectMessagesCardProps) => {
  const messageListRef = useRef<HTMLDivElement>(null);
  const latestMessageId = messages.at(-1)?.messageId;

  useEffect(() => {
    if (isLoading) return;

    const frameId = window.requestAnimationFrame(() => {
      const messageList = messageListRef.current;
      if (messageList) messageList.scrollTop = messageList.scrollHeight;
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isLoading, latestMessageId]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <Card className="flex h-full min-h-0 flex-col border-border bg-card shadow-sm">
      <CardHeader className="border-b">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <MessageSquare className="size-4" />
            Tin nhắn cột mốc
          </CardTitle>
          <div className="text-right text-xs font-medium text-muted-foreground">
            {conversationName ? <p>{conversationName}</p> : null}
            {hasConversation ? (
              <p>{isConnected ? "Đã kết nối theo thời gian thực" : "Kết nối dự phòng REST"}</p>
            ) : null}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 flex-col gap-4">
        {!hasConversation ? (
          <EmptyInline
            icon={MessageSquare}
            title="Chưa có cuộc trò chuyện dự án"
            description="Hãy bắt đầu cuộc trò chuyện từ đề xuất; nội dung sẽ tiếp tục tại đây sau khi dự án bắt đầu."
          />
        ) : isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner />
            Đang tải tin nhắn...
          </div>
          ) : (
          <div
            ref={messageListRef}
            className="min-h-52 flex-1 space-y-3 overflow-y-auto rounded-lg border bg-muted/20 p-3 lg:min-h-0"
          >
            {messages.length ? (
              messages.map((message) => {
                const isMine = message.senderId === currentUserId;

                return (
                  <div
                    key={message.messageId}
                    className={
                      isMine
                        ? "flex items-end justify-end gap-2"
                        : "flex items-end justify-start gap-2"
                    }
                  >
                    {!isMine ? (
                      <Avatar size="sm">
                        <AvatarImage
                          src={message.senderAvatarUrl ?? ""}
                          alt={message.senderName}
                        />
                        <AvatarFallback>
                          {getFallBack(message.senderName)}
                        </AvatarFallback>
                      </Avatar>
                    ) : null}
                    <div
                      className={[
                        "max-w-[82%] rounded-lg px-3 py-2 text-sm leading-6",
                        isMine
                          ? "bg-primary text-primary-foreground"
                          : "border bg-background text-foreground",
                      ].join(" ")}
                    >
                      {!isMine ? (
                        <p className="mb-1 text-[11px] font-semibold text-muted-foreground">
                          {message.senderName}
                        </p>
                      ) : null}
                      <p className="whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Chưa có tin nhắn.
              </p>
            )}
          </div>
        )}

        {isLocked ? (
          <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
            {lockMessage}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="flex gap-2 rounded-lg border bg-white p-2">
          <Input
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            placeholder={
              isLocked ? "Tạm dừng nhắn tin trong thời gian tranh chấp" : "Nhập tin nhắn..."
            }
            disabled={!hasConversation || isSending || isLocked}
          />
          <Button
            type="submit"
            size="icon"
            className="rounded-md"
            disabled={!hasConversation || isSending || isLocked || !value.trim()}
          >
            {isSending ? <Spinner /> : <Send className="size-4" />}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProjectMessagesCard;

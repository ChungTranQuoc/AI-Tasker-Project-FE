import type { ConversationResponse } from "@/types/message.type";

export const getOtherName = (
  conversation: ConversationResponse,
  currentUserId?: number,
) => {
  return conversation.clientId === currentUserId
    ? conversation.expertName
    : conversation.clientName;
};

export const getOtherAvatarUrl = (
  conversation: ConversationResponse,
  currentUserId?: number,
) => {
  return conversation.clientId === currentUserId
    ? conversation.expertAvatarUrl
    : conversation.clientAvatarUrl;
};

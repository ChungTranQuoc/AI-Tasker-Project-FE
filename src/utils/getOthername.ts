import type { ConversationResponse } from "@/types/message.type";

export const getOtherName = (
  conversation: ConversationResponse,
  currentUserId?: number,
) => {
  return conversation.applicationId === currentUserId
    ? conversation.expertName
    : conversation.clientName;
};

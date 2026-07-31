import { conversationApi } from "@/services/conversationApi"
import type { ConversationResponse } from "@/types/message.type";
import { type QueryClient, useQuery } from "@tanstack/react-query"

export const conversationsQueryKey = ["conversations"] as const;

export const clearConversationUnreadCount = async (
  queryClient: QueryClient,
  conversationId: number,
) => {
  await queryClient.cancelQueries({ queryKey: conversationsQueryKey });

  if (!queryClient.getQueryData(conversationsQueryKey)) {
    await queryClient.invalidateQueries({ queryKey: conversationsQueryKey });
    return;
  }

  queryClient.setQueryData<ConversationResponse[]>(
    conversationsQueryKey,
    (conversations) =>
      conversations?.map((conversation) =>
        conversation.conversationId === conversationId
          ? { ...conversation, unreadCount: 0 }
          : conversation,
      ),
  );

  // The server marks messages as read while the history request is handled.
  // Refetch so the sidebar and any other consumer use the persisted count.
  await queryClient.invalidateQueries({
    queryKey: conversationsQueryKey,
    exact: true,
  });
};

export const useConversations = () => {
   return useQuery({
     queryKey: conversationsQueryKey,
     queryFn: conversationApi.getMyConversations,
   });
}

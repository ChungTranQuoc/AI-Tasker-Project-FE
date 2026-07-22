
import { ROUTES } from "@/models/routePath";
import { conversationApi } from "@/services/conversationApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type OpenApplicationConversationParams = {
  applicationId?: number | null;
  expertName?: string | null;
  jobPostTitle: string;
};

export function useOpenApplicationConversation() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({
      applicationId,
      expertName,
      jobPostTitle,
    }: OpenApplicationConversationParams) => {
      if (!applicationId) {
        throw new Error("Thiếu mã hồ sơ ứng tuyển");
      }

      try {
        const firstMessage = `Hi ${
          expertName ?? "there"
        }, I saw your application for "${jobPostTitle}" and would like to discuss more.`;

        const response = await conversationApi.startConversation({
          applicationId,
          content: firstMessage,
        });

        return response.conversation;
      } catch (error) {
        /**
         * BE trả 409 khi conversation đã tồn tại.
         * Khi đó không tạo mới nữa, mà lấy danh sách conversation
         * rồi tìm conversation có cùng applicationId.
         */
        if (isAxiosError(error) && error.response?.status === 409) {
          const conversations = await queryClient.fetchQuery({
            queryKey: ["conversations"],
            queryFn: conversationApi.getMyConversations,
          });

          const existingConversation = conversations.find(
            (conversation) => conversation.applicationId === applicationId,
          );

          if (existingConversation) {
            return existingConversation;
          }
        }

        throw error;
      }
    },

    onSuccess: (conversation) => {
      /**
       * Làm mới cache để trang Messenger/list conversation nhận data mới nhất.
       */
      void queryClient.invalidateQueries({
        queryKey: ["conversations"],
      });

      navigate(
        `${ROUTES.CLIENT_PAGE}/${ROUTES.MESSAGES}/${conversation.conversationId}`,
      );
    },

    onError: () => {
      toast.error("Không thể mở cuộc trò chuyện");
    },
  });

  return {
    isOpeningMessage: mutation.isPending,

    /**
     * Dùng cho button onClick, không cần await.
     */
    openApplicationConversation: mutation.mutate,

    /**
     * Dùng khi component cần await kết quả.
     */
    openApplicationConversationAsync: mutation.mutateAsync,
  };
}

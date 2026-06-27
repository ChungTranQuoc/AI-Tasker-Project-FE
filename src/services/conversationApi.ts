import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { ConversationResponse, ConversationStartResponse } from "@/types/message.type";

type StartConversationPayload = {
  applicationId: number;
  content: string;
};

export const conversationApi = {
  /**
   * Lấy tất cả conversation của user hiện tại.
   * Dùng khi mở Messenger hoặc khi cần tìm conversation đã tồn tại.
   */
  getMyConversations: async (): Promise<ConversationResponse[]> => {
    const response =
      await api.get<APIResponse<ConversationResponse[]>>("/conversations/my");

    return response.data.result ?? [];
  },

  /**
   * Client tạo conversation từ application của expert.
   * Backend yêu cầu client gửi message đầu tiên trong body.
   */

  startConversation: async ({
    applicationId,
    content,
  }: StartConversationPayload): Promise<ConversationStartResponse> => {
    const response = await api.post<APIResponse<ConversationStartResponse>>(
      `/conversations/applications/${applicationId}/start`,
      { content },
    );

    return response.data.result;
  },
};

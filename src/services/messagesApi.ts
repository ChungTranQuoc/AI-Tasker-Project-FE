import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { MessageResponse } from "@/types/message.type";

type SendMessagePayload = {
    conversationId: number;
    content: string;
};

export const messageApi = {
    getMessages: async (conversationId : number) : Promise<MessageResponse[]> => {
        const response = await api.get<APIResponse<MessageResponse[]>>(`/messages/conversations/${conversationId}`);
        return response.data.result ?? [];
    },

    sendMessage: async (payload: SendMessagePayload): Promise<MessageResponse> => {
        const response = await api.post<APIResponse<MessageResponse>>(
            "/messages",
            payload,
        );

        return response.data.result;
    }
}

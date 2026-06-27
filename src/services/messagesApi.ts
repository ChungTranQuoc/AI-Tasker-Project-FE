import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { MessageResponse } from "@/types/message.type";


export const messageApi = {
    getMessages: async (conversationId : number) : Promise<MessageResponse[]> => {
        const response = await api.get<APIResponse<MessageResponse[]>>(`/messages/conversations/${conversationId}`);
        return response.data.result ?? [];
    } 
}
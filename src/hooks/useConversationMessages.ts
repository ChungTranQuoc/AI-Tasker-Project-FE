import { messageApi } from "@/services/messagesApi"
import { useQuery } from "@tanstack/react-query"


export const useConversationMessages = (conversationId?: number) => {
return useQuery({
    queryKey: ["conversation-messages", conversationId],
    queryFn: () => messageApi.getMessages(conversationId!),

    enabled: !!conversationId, // phải có data mới cho gọi api

    //Quan trọng: mỗi lần mở lại phòng chat thì gọi API lấy lịch sử mới nhất
    staleTime: 0,
    refetchOnMount: "always"
})
}
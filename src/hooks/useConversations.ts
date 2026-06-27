import { conversationApi } from "@/services/conversationApi"
import { useQuery } from "@tanstack/react-query"


export const useConversations = () => {
   return useQuery({
     queryKey: ["conversations"],
     queryFn: conversationApi.getMyConversations,
   });
}
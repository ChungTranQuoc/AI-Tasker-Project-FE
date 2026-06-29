

export type ConversationResponse = {
    conversationId: number;
    applicationId: number;
    jobPostId: number;
    projectId: number | null;
    clientId: number;
    clientName: string;
    expertId: number;
    expertName: string;
    conversationType: "APPLICATION" | "PROJECT";
    unreadCount?: number | null;
    convertedToProjectAt?: string | null;
    createAt?: string | null;
    updateAt?: string | null;
}

export type MessageResponse = {
    messageId: number;
    conversationId: number;
    senderId: number;
    senderName: string;
    receiverId: number;
    receiverName: string;
    content: string;
    isRead: boolean;
    sendAt: string
}

export type ConversationStartResponse = {

    conversation: ConversationResponse;
    firstMessage: MessageResponse;
}

export type ReadReceiptResponse = {
    conversationId: number;
    readerId: number;
    readCount: number;
    readAt: string;
}



export type ConversationResponse = {
    conversationId: number;
    applicationId: number;
    jobPostId: number;
    projectId: number | null;
    clientId: number;
    clientName: string;
    clientAvatarUrl?: string | null;
    expertId: number;
    expertName: string;
    expertAvatarUrl?: string | null;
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
    senderAvatarUrl?: string | null;
    receiverId: number;
    receiverName: string;
    receiverAvatarUrl?: string | null;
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

export type NotificationType =
  | "APPLICATION"
  | "INVITATION"
  | "PROJECT"
  | "ESCROW"
  | "DELIVERABLE"
  | "REVISION"
  | "REVIEW"
  | "WITHDRAW"
  | "DISPUTE"
  | "REPORT"
  | "SYSTEM";

export type ReferenceType =
  | "JOB_POST"
  | "APPLICATION"
  | "INVITATION"
  | "PROJECT"
  | "ESCROW"
  | "DELIVERABLE"
  | "REVIEW"
  | "WITHDRAW"
  | "DISPUTE"
  | "CONVERSATION"
  | "REPORT"
  | "NONE";

export type NotificationResponse = {
  notificationId: number;
  userId: number;
  title: string;
  content: string;
  notificationType: NotificationType;
  referenceType: ReferenceType;
  referenceId: number | null;
  isRead: boolean;
  createdAt: string;
};

export type UnreadNotificationCountResponse = {
  unreadCount: number;
};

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
  | "SYSTEM"
  | "EXPERT_SERVICE";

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
  | "EXPERT_SERVICE"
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

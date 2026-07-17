import type {
  AIServiceStatusFilter,
  JobPostStatusFilter,
} from "@/features/admin/content-moderation/types/adminContentModeration.type";

export const jobPostStatusOptions: JobPostStatusFilter[] = [
  "ALL",
  "DRAFT",
  "OPEN",
  "HIDDEN",
  "CLOSED",
  "CANCELED",
];

export const aiServiceStatusOptions: AIServiceStatusFilter[] = [
  "ALL",
  "DRAFT",
  "PENDING_REVIEW",
  "OPEN",
  "REJECTED",
  "DELETED",
];

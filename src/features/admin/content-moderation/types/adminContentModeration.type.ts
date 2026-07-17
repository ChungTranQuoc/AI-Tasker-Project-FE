import type {
  AIService,
  AIServiceStatus,
} from "@/types/aiService.type";
import type { JobPost, JobPostStatus, SortDirection } from "@/types/jobpost.type";
import type { PaginationResult } from "@/types/pagination.type";

export type AdminContentModerationPayload = {
  banOwner?: boolean;
  reason?: string;
};

export type AdminJobPostFilterRequest = {
  page: number;
  size: number;
  sortBy: string;
  sortDirection: SortDirection;
  search?: string;
  jobPostStatus?: Exclude<JobPostStatus, "CANCELLED">;
  ownerUserId?: number;
};

export type AdminAIServiceFilterRequest = {
  page: number;
  size: number;
  sortBy: string;
  sortDirection: SortDirection;
  search?: string;
  serviceStatus?: AIServiceStatus;
  ownerUserId?: number;
  categoryId?: number;
};

export type AdminJobPostPage = PaginationResult<JobPost>;
export type AdminAIServicePage = PaginationResult<AIService>;
export type ContentTab = "JOB_POST" | "AI_SERVICE";
export type JobPostStatusFilter = Exclude<JobPostStatus, "CANCELLED"> | "ALL";
export type AIServiceStatusFilter = AIServiceStatus | "ALL";

export type ModerationTarget =
  | { type: "JOB_POST"; item: JobPost }
  | { type: "AI_SERVICE"; item: AIService };

import type { Skill } from "./skill";

export type { CreateJobPostAiDraftPayload } from "@/features/job-post/types/createJobPostAiDraftPayload.type";

export type JobPostStatus =
  | "DRAFT"
  | "OPEN"
  | "HIDDEN"
  | "CLOSED"
  | "CANCELED"
  | "CANCELLED";

export type SortDirection = "ASCENDING" | "DESCENDING";

export type CreateJobPostPayload = {
  title: string;
  requirementDescription: string;
  businessGoal: string;
  mainFeatures: string;
  budgets: number;
  timeLine: string;
  selectedSkillIds: number[];
};

export type JobPostDraft = CreateJobPostPayload & {
  isValid?: boolean;
  rejectionReason?: string | null;
  skills?: Array<{ skillId: number }>;
};

// Map theo response BE.
export type JobPost = {
  jobPostId: number;
  clientId: number;
  clientUserId?: number;
  clientName?: string | null;
  clientEmail?: string | null;
  title: string;
  requirementDescription: string;
  businessGoal: string;
  mainFeatures: string;
  budgets: number;
  timeLine: string;
  jobPostStatus: JobPostStatus;
  skills: Skill[];
  createdAt?: string;
  updatedAt?: string;
};

// Form filter.
export type JobPostFilter = {
    skillIds: number[];
    budgetFrom: number;
    budgetTo: number;
}


// Body gửi lên BE bao gồm cả form filter.
export type JobPostFilterRequest = {
    page: number; // BE là 0, FE là 1.
    size: number;
    sortBy: string;
    sortDirection: SortDirection;
    search: string;
    filter: JobPostFilter;
}

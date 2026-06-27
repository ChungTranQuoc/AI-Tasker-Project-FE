import type { Skill } from "./skill";
 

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
  skills?: Array<{ skillId: number }>;
};

//map theo response BE
export type JobPost = {
  jobPostId: number;
  clientId: number;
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

// form filter
export type JobPostFilter = {
    skillIds: number[];
    budgetFrom: number;
    budgetTo: number;
}


//body gửi lên be bao gồm cả form filter
export type JobPostFilterRequest = {
    page: number; // be là 0 , fe là 1  
    size: number;
    sortBy: string;
    sortDirection: SortDirection;
    search: string;
    filter: JobPostFilter;
}

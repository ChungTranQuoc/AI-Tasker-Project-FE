import type { Skill } from "./skill";

// map theo response BE cua man My Job Posts
export type MyJobPost = {
  jobPostId: number;
  clientId: number;
  title: string;
  requirementDescription: string;
  businessGoal: string;
  mainFeatures: string;
  budgets: number;
  timeLine: string;
  jobPostStatus?: string;
  skills: Skill[];
  applicationCount?: number | null;
  createdAt?: string;
  updatedAt?: string;
};

import type { Skill } from "./skill";

// Map theo response BE của màn My Job Posts.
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
  createAt?: string;
  updateAt?: string;
};

import type { User } from "./user";

export interface ExpertProfile {
  expertProfileId: number;
  user: User;
  bio: string;
  category: string;
  skills: string;
  yearsOfExperience: number;
  portfolioUrl: string;
  rating: number;
  completedProjects: number;
  createAt: string;
  updateAt: string;
}
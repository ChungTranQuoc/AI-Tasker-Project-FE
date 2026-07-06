import type { Category } from "@/types/category";
import type { ExpertVerificationResponse } from "@/types/expert-verification.type";
import type { Skill } from "@/types/skill";

export interface ExpertProfile {
  expertProfileId: number;
  bio: string;
  category: string | Category | null;
  skills: string | Skill[] | null;
  yearsOfExperience?: number;
  yearOfExperience?: number;
  portfolioUrl?: string | null;
  rating: number;
  completedProjects: number;
  verification?: ExpertVerificationResponse | null;
  createAt?: string;
  updateAt?: string;
}

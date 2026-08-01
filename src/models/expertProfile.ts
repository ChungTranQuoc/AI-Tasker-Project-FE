import type { Category } from "@/types/category";
import type { ExpertVerificationResponse } from "@/types/expert-verification.type";
import type { Skill } from "@/types/skill";

export interface ExpertProfile {
  expertProfileId: number;
  expertUserId?: number | null;
  expertName?: string | null;
  username?: string | null;
  avatarUrl?: string | null;
  bio: string;
  category: string | Category | null;
  skills: string | Skill[] | null;
  yearsOfExperience?: number;
  yearOfExperience?: number;
  portfolioUrl?: string | null;
  rating: number;
  ratingCount?: number;
  completedProjects: number;
  openAiServiceCount?: number;
  verification?: ExpertVerificationResponse | null;
  createAt?: string;
  updateAt?: string;
}

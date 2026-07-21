import type { PaginationResult } from "@/types/pagination.type";

export type ExpertRating = {
  ratingId: number;
  clientProfileId: number;
  clientName: string;
  clientAvatarUrl?: string | null;
  expertProfileId: number;
  expertName: string;
  expertServiceId?: number | null;
  expertServiceName?: string | null;
  projectId?: number | null;
  projectTitle?: string | null;
  targetType: "EXPERT_SERVICE" | "PROJECT_EXPERT";
  rating: number;
  review?: string | null;
  createAt?: string | null;
  updateAt?: string | null;
};

export type ExpertRatingFilterRequest = {
  targetType?: "EXPERT_SERVICE" | "PROJECT_EXPERT";
  expertServiceId?: number;
  expertProfileId: number;
  projectId?: number;
  minRating: number;
  maxRating: number;
  hasReview?: boolean;
  sortType: "NEWEST" | "OLDEST" | "HIGHEST" | "LOWEST";
  page: number;
  size: number;
};

export type ExpertRatingPage = PaginationResult<ExpertRating>;

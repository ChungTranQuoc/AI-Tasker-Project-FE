export type CreateClientProjectRatingPayload = {
  rating: number;
  review: string;
};

export type ClientProjectRatingResponse = {
  ratingId: number;
  clientProfileId: number;
  clientName: string;
  clientAvatarUrl?: string | null;
  expertProfileId: number;
  expertName: string;
  expertServiceId?: number | null;
  expertServiceName?: string | null;
  projectId: number;
  projectTitle: string;
  targetType: "EXPERT" | "EXPERT_SERVICE" | "PROJECT";
  rating: number;
  review?: string | null;
  createAt?: string | null;
  updateAt?: string | null;
};

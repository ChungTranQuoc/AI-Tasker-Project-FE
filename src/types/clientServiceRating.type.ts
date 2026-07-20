export type CreateClientServiceRatingPayload = {
  rating: number;
  review: string;
};

export type ClientServiceRatingResponse = {
  ratingId: number;
  clientProfileId: number;
  clientName: string;
  clientAvatarUrl?: string | null;
  expertProfileId: number;
  expertName: string;
  expertServiceId: number;
  expertServiceName: string;
  projectId?: number | null;
  projectTitle?: string | null;
  targetType: "EXPERT_SERVICE";
  rating: number;
  review?: string | null;
  createAt?: string | null;
  updateAt?: string | null;
};

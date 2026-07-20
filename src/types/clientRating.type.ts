export type ClientRatingRecord = {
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
  targetType: "EXPERT" | "EXPERT_SERVICE" | "PROJECT";
  rating: number;
  review?: string | null;
  createAt?: string | null;
  updateAt?: string | null;
};

export type UpdateClientRatingPayload = {
  rating: number;
  review: string;
};

export type ClientOwnReview = {
  rating: ClientRatingRecord;
  sourceId: number;
  sourceTitle: string;
  sourceType: "AI_SERVICE" | "PROJECT";
};

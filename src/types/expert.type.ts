export interface ExpertRegisterRequest {
  username: string;
  password: string;
  email: string;
  fullName: string;
  phone: string;
  avatarUrl: string | null;
  bio: string;
  categoryId: number;
  skillIds: number[];
  yearOfExperience: number;
  portfolioUrl?: string | null;
  certificateUrl: string;
}

export interface UpdateExpertProfileRequest {
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string | null | undefined;

  bio: string;
  categoryId: number;
  skillIds: number[];
  yearOfExperience: number;
  portfolioUrl?: string | null;
}

export interface ExpertRegisterRequest {
  username: string;
  password: string;
  email: string;
  fullName: string;
  phone: string;
  avatarUrl: string | null;
  bio: string;
  category: string;
  skills: string;
  yearOfExperience: number;
  yearsOfExperience?: number;
  portfolioUrl: string;
}

export interface UpdateExpertProfileRequest {
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string | null | undefined;

  bio: string;
  category: string;
  skills: string;
  yearOfExperience: number;
  yearsOfExperience?: number;
  portfolioUrl: string| null | undefined;
}
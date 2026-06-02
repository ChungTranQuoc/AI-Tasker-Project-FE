export interface ExpertRegisterRequest {
  username: string;
  password: string;
  email: string;
  fullName: string;
  phone: string;

  bio: string;
  category: string;
  skills: string;
  yearsOfExperience: number;
  portfolioUrl: string;
}
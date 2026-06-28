export interface ExpertProfile {
  expertProfileId: number;
  bio: string;
  category: string;
  skills: string;
  yearsOfExperience?: number;
  yearOfExperience?: number;
  portfolioUrl: string;
  rating: number;
  completedProjects: number;
  createAt?: string;
  updateAt?: string;
}

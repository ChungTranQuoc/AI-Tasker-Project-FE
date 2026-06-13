export interface User {
  userId: number;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  role: "CLIENT" | "EXPERT";
  userStatus?: string;
  clientProfile?: clientProfile | null;
  expertProfile?: expertProfile | null;
}

export interface clientProfile {
  clientProfileId: number,
  companyName: string,
  contactName: string,
  description: string,
  businessField: string,
  address: string,
}

export interface expertProfile {
  expertProfileId: number,
  bio: string,
  category: string,
  skills: string,
  yearsOfExperience: number,
  portfolioUrl: string,
  rating: number,
  completedProjects: number

}

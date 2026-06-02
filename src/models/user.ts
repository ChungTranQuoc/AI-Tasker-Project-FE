export interface User {
  userId: number;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  role: "CLIENT" | "EXPERT";
  accessToken: string;
  clientProfile : clientProfile,
  expertProfile: expertProfile
}

export interface clientProfile {
  clientProfileId: number,
  companyName: string,
  contactName: string,
  description: string,
  bussinessField: string,
  address: string,
}

export interface expertProfile {
  expertProfileId: number,
  bio: string,
  category: string,
  skills: string,
  yearsOfExperience: string,
  portfolioUrl: string,
  rating: number,
  completeProjects: number

}
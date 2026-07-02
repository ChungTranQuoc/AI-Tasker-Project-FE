import type { ClientProfile } from "./clientProfile";
import type { ExpertProfile } from "./expertProfile";

export interface User {
  userId: number;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  role: "CLIENT" | "EXPERT" | "ADMIN";
  userStatus?: string;
  clientProfile?: ClientProfile | null;
  expertProfile?: ExpertProfile | null;
}

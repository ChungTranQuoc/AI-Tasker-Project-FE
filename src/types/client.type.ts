

export interface ClientRegisterRequest {
  fullName: string;
  username: string;
  password: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  companyName: string;
  contactName: string;
  description: string;
  businessField: string;
  address: string;
}

export interface UpdateClientProfileRequest {
  fullName: string;
  email: string;
  phone: string;
  role: string,
  avatarUrl: string | null | undefined;
  companyName: string;
  contactName: string;
  description: string;
  businessField: string;
  address: string;
}

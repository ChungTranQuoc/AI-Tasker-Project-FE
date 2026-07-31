import type { Category } from "@/types/category";
import type { InvoiceResponse } from "@/types/payment.type";
import type { Skill } from "@/types/skill";
import type { SortDirection } from "./jobpost.type";

export type AIServiceStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "OPEN"
  | "REJECTED"
  | "DELETED";

export type ServiceFileResponse = {
  serviceFileId: number;
  fileContent: string;
  productType: string;
  productFile: string;
  isActive: boolean;
};

export type AIService = {
  serviceId: number;
  expertProfileId?: number;
  expertUserId?: number;
  expertName?: string | null;
  expertEmail?: string | null;
  expertAvatarUrl?: string | null;
  serviceName: string;
  serviceDescription: string;
  serviceFee: number;
  currency?: string;
  serviceImage?: string;
  videoDemo?: string;
  serviceStatus?: AIServiceStatus;
  rejectionReason?: string | null;
  submittedAt?: string | null;
  reviewedAt?: string | null;
  reviewedById?: number | null;
  reviewedByName?: string | null;
  reviewCount?: number | null;
  rating?: number | null;
  ratingCount?: number | null;
  category?: Category;
  skills: Skill[];
  serviceFileResponse?: ServiceFileResponse;
};

export type AIServiceFilter = {
  categoryId: number;
  skillIds: number[];
  feeFrom: number;
  feeTo: number;
  minRating: number;
};

export type AIServiceFilterRequest = {
  page: number;
  size: number;
  sortBy: string;
  sortDirection: SortDirection;
  search: string;
  filter: {
    categoryId: number | null;
    skillIds: number[];
    feeFrom: number | null;
    feeTo: number | null;
    minRating: number | null;
  };
};

export type ClientServiceResponse = {
  clientServiceId?: number;
  serviceId: number;
  invoiceId?: number | null;
  paymentTransactionId?: number | null;
  serviceName: string;
  serviceDescription?: string | null;
  serviceFee?: number | null;
  currency?: string | null;
  serviceImage?: string | null;
  serviceStatus?: AIServiceStatus | null;
  category?: Category | null;
  skills?: Skill[] | null;
  serviceFileResponse?: ServiceFileResponse | null;
  serviceType?: string | null;
  description?: string | null;
  serviceFile?: string | null;
  videoDemo?: string | null;
  instructionFile?: string | null;
  version?: number | null;
  receivedAt?: string | null;
  expiredAt?: string | null;
  createdAt?: string | null;
  expertService?: AIService | null;
  invoice?: InvoiceResponse | null;
};

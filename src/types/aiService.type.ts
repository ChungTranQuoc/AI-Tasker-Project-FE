import type { Category } from "@/types/category";
import type { Skill } from "@/types/skill";
import type { SortDirection } from "./jobpost.type";

export type AIServiceStatus = "DRAFT" | "OPEN" | "CLOSED" | "INACTIVE" | "DELETED";

export type ServiceFileResponse = {
  serviceFileId: number;
  fileContent: string;
  productType: string;
  productFile: string;
  isActive: boolean;
};

export type AIService = {
  serviceId: number;
  serviceName: string;
  serviceDescription: string;
  serviceFee: number;
  currency?: string;
  serviceImage?: string;
  videoDemo?: string;
  serviceStatus?: AIServiceStatus;
  category?: Category;
  skills: Skill[];
  serviceFileResponse?: ServiceFileResponse;
};

export type AIServiceFilter = {
  categoryId: number;
  skillIds: number[];
  feeFrom: number;
  feeTo: number;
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
  };
};
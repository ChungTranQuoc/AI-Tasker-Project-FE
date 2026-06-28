import type { Category } from "@/types/category";
import type { Skill } from "@/types/skill";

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


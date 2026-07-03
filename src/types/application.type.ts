import type { InvoiceResponse } from "@/types/payment.type";

export interface ExpertProposalRequest {
  title: string;
  technologies: string | null;
  detailContent: string;
  priceToUnlock: number;
}

export interface ExpertApplicationRequest {
  expectedPrice: number;
  estimatedTimeline: string;
  shortMessage: string | null;
  proposal?: ExpertProposalRequest | null;
  createAt?: string | null;
  updateAt?: string | null;
}

export interface ExpertProposalResponse {
  proposalId?: number | null;
  applicationId?: number | null;
  title?: string | null;
  technologies?: string | null;
  detailContent?: string | null;
  priceToUnlock?: number | null;
  isUnlocked?: boolean | null;
  createAt?: string | null;
  updateAt?: string | null;
}

export interface ExpertApplicationResponse {
  applicationId?: number | null;
  jobPostId?: number | null;
  expertProfileId?: number | null;
  expertName?: string | null;
  expertAvatarUrl?: string | null;
  expectedPrice?: number | null;
  estimatedTimeline?: string | null;
  shortMessage?: string | null;
  proposal?: ExpertProposalResponse | null;
  invoice?: InvoiceResponse | null;
  createAt?: string | null;
  updateAt?: string | null;
}

export interface SubmitJobApplicationVariables {
  jobPostId: number;
  payload: ExpertApplicationRequest;
}

export type JobPostApplicationsResponse = ExpertApplicationResponse[];

export type JobPostBasicInfo = {
  jobPostId: number;
  title: string;
  requirementDescription: string;
  businessGoal: string;
  mainFeatures: string;
  budgets: number;
  timeLine: string;
  jobPostStatus?: string | null;
};

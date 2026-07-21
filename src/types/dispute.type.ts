import type { ProjectCard, ProjectDeliverable } from "@/types/project.type";
import type { MessageResponse } from "@/types/message.type";
import type { InvoiceResponse } from "@/types/payment.type";

export type DisputeStatus = "OPEN" | "UNDER_REVIEW" | "RESOLVED" | "REJECTED";
export type DisputeDecision =
  | "REFUND_CLIENT"
  | "RELEASE_EXPERT"
  | "SPLIT"
  | "REJECT";
export type DisputeProjectOutcome =
  | "PENDING_ADMIN_REVIEW"
  | "CONTINUE_PROJECT"
  | "CLOSE_PROJECT";

export type CreateDisputeRequest = {
  deliverableId?: number | null;
  reason: string;
  evidence?: string | null;
};

export type AdminDisputeFilterRequest = {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: "ASCENDING" | "DESCENDING";
  search?: string;
  disputeStatus?: DisputeStatus;
  disputeDecision?: DisputeDecision;
  projectId?: number;
  reporterId?: number;
};

export type ResolveDisputeRequest = {
  decision: DisputeDecision;
  refundAmount?: number;
  releaseAmount?: number;
  response?: string;
};

export type DisputeResponse = {
  disputeId: number;
  projectId: number;
  projectTitle: string;
  deliverableId?: number | null;
  disputedStep?: string | null;
  disputedStepTitle?: string | null;
  disputedDeliverableVersion?: number | null;
  disputedDeliverableSubmittedAt?: string | null;
  reporterId: number;
  reporterName?: string | null;
  reportedAgainstId: number;
  reportedAgainstName?: string | null;
  reason: string;
  evidence?: string | null;
  response?: string | null;
  disputeStatus: DisputeStatus;
  disputeDecision?: DisputeDecision | null;
  projectOutcome?: DisputeProjectOutcome | null;
  refundAmount: number;
  releaseAmount: number;
  escrowHeldAmount?: number | null;
  escrowPlatformFee?: number | null;
  escrowExpertAmount?: number | null;
  escrowStatus?: string | null;
  project?: ProjectCard | null;
  deliverables?: ProjectDeliverable[] | null;
  invoice?: InvoiceResponse | null;
  conversationId?: number | null;
  messages?: MessageResponse[] | null;
  createdAt: string;
  resolvedAt?: string | null;
};

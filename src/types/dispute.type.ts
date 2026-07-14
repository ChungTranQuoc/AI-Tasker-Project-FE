export type DisputeStatus = "OPEN" | "UNDER_REVIEW" | "RESOLVED" | "REJECTED";
export type DisputeDecision =
  | "REFUND_CLIENT"
  | "RELEASE_EXPERT"
  | "SPLIT"
  | "REJECT";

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
  reporterId: number;
  reporterName?: string | null;
  reportedAgainstId: number;
  reportedAgainstName?: string | null;
  reason: string;
  evidence?: string | null;
  response?: string | null;
  disputeStatus: DisputeStatus;
  disputeDecision?: DisputeDecision | null;
  refundAmount: number;
  releaseAmount: number;
  escrowHeldAmount?: number | null;
  createdAt: string;
  resolvedAt?: string | null;
};

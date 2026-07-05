import type { TimelineUnit } from "@/types/timeline.type";

export type InvitationStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED"
  | "PAYMENT_EXPIRED";

export type InvitationCreateRequest = {
  applicationId: number;
  projectTitle: string;
  finalRequirement: string;
  expectedOutput: string;
  acceptanceCriteria: string;
  finalOfferedPrice: number;
  finalTimelineValue: number;
  finalTimelineUnit: TimelineUnit;
  clientAcceptedTerms: true;
};

export type InvitationAcceptRequest = {
  expertAcceptedTerms: true;
};

export type InvitationResponse = {
  invitationId: number;
  applicationId: number;
  jobPostId: number;
  jobPostTitle: string;
  clientProfileId: number;
  companyName?: string | null;
  contactName?: string | null;
  expertProfileId: number;
  expertName?: string | null;
  projectTitle: string;
  finalRequirement: string;
  expectedOutput: string;
  acceptanceCriteria: string;
  finalOfferedPrice: number;
  finalTimelineValue: number;
  finalTimelineUnit: TimelineUnit;
  finalTimeline: string;
  clientAcceptedTerms: boolean;
  expertAcceptedTerms: boolean;
  invitationStatus: InvitationStatus;
  expiresAt: string;
  respondedAt?: string | null;
  paymentDeadline?: string | null;
  createAt: string;
  updateAt: string;
};

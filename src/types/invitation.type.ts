export type InvitationStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED";

/**
 * Payload gửi tới POST /api/invitations.
 */
export type InvitationCreateRequest = {
  applicationId: number;
  projectTitle: string;
  finalRequirement: string;
  expectedOutput: string;
  acceptanceCriteria: string;
  finalOfferedPrice: number;
  finalTimeline: string;
  clientAcceptedTerms: true;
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
  finalTimeline: string;
  clientAcceptedTerms: boolean;
  expertAcceptedTerms: boolean;
  invitationStatus: InvitationStatus;
  expiresAt: string;
  respondedAt?: string | null;
  createAt: string;
  updateAt: string;
};

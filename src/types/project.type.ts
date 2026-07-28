export type ProjectStatus =
  | "WAITING_ESCROW"
  | "ACTIVE"
  | "DISPUTED"
  | "COMPLETED"
  | "CANCELED";

export type InvitationStatus =
  | "PENDING"
  | "ACCEPTED"
  | "PAYMENT_EXPIRED"
  | "REJECTED"
  | "EXPIRED";

export type ProjectWorkflowStatus =
  | ProjectStatus
  | "WAITING_EXPERT_ACCEPT"
  | "PAYMENT_EXPIRED"
  | "REJECTED"
  | "EXPIRED";

export type ProjectSourceType = "PROJECT" | "INVITATION";

export type ProjectStepStatus = "DONE" | "CURRENT" | "LOCKED";

export type MilestoneStep = "DOCUMENT" | "SOURCE_CODE" | "FINAL_CONFIRMATION";

export type MilestoneStatus =
  | "WAITING_EXPERT_SUBMIT"
  | "WAITING_CLIENT_REVIEW"
  | "REVISION_REQUESTED"
  | "COMPLETED";

export type ProjectStep = {
  code: string;
  label: string;
  status: ProjectStepStatus;
};

export type ProjectCard = {
  projectId?: number | null;
  invitationId: number;
  applicationId: number;
  jobPostId: number;
  currentUserRole: "CLIENT" | "EXPERT";
  sourceType?: ProjectSourceType | null;
  workflowStatus?: ProjectWorkflowStatus | string | null;
  title: string;
  description?: string | null;
  expectedOutput?: string | null;
  acceptanceCriteria?: string | null;
  projectStatus?: ProjectStatus | null;
  invitationStatus?: InvitationStatus | null;
  escrowStatus?: string | null;
  paymentStatus?: string | null;
  clientName?: string | null;
  clientAvatarUrl?: string | null;
  companyName?: string | null;
  expertName?: string | null;
  expertAvatarUrl?: string | null;
  budget?: number | null;
  timeline?: string | null;
  deadlineAt?: string | null;
  paymentDeadlineAt?: string | null;
  currentStepCode?: string | null;
  currentStepTitle?: string | null;
  currentStepDescription?: string | null;
  milestoneStatus?: string | null;
  canPayWithSepay: boolean;
  canOpenWorkspace: boolean;
  canOpenDispute?: boolean | null;
  canViewPaymentStatus: boolean;
  canViewDetails: boolean;
  canViewSummary: boolean;
  canDownloadReceipt: boolean;
  steps?: ProjectStep[] | null;
  startAt?: string | null;
  completedAt?: string | null;
  createAt?: string | null;
  updateAt?: string | null;
};

export type ProjectMilestone = {
  projectId: number;
  milestoneId: number;
  currentStep: MilestoneStep;
  currentStepTitle: string;
  status: MilestoneStatus;
  step1ApprovedAt?: string | null;
  step2ApprovedAt?: string | null;
  finalApprovedAt?: string | null;
  autoReleaseAt?: string | null;
  canApprove?: boolean;
  canRequestRevision?: boolean;
};

export type ProjectServiceFile = {
  serviceFileId: number;
  fileContent?: string | null;
  productType?: string | null;
  productFile?: string | null;
  fileName?: string | null;
  isActive?: boolean | null;
};

export type ProjectDeliverable = {
  deliverableId: number;
  projectId: number;
  milestoneId: number;
  expertId: number;
  step: MilestoneStep;
  version: number;
  submittedAt?: string | null;
  reviewedAt?: string | null;
  files?: ProjectServiceFile[] | null;
};

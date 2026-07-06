export type ExpertVerificationStatus = "SUBMITTED" | "VERIFIED" | "REJECTED";

export type ExpertVerificationResponse = {
  verificationId: number;
  expertProfileId?: number | null;
  expertUserId?: number | null;
  expertName?: string | null;
  expertEmail?: string | null;
  certificateUrl: string;
  verificationStatus: ExpertVerificationStatus;
  rejectReason?: string | null;
  verifiedAt?: string | null;
  verifiedByAdminId?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type RejectExpertVerificationRequest = {
  reason: string;
};

export type ResubmitExpertCertificateRequest = {
  certificateUrl: string;
};

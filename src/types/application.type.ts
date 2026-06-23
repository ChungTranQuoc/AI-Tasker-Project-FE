/**
 * Payload proposal gửi tới ExpertProposalRequest của backend.
 */
export interface ExpertProposalRequest {
  title: string;

  // Backend nhận một chuỗi phân tách bằng dấu phẩy, không nhận string[].
  technologies: string | null;

  // Nội dung từ rich text editor được gửi dưới dạng HTML string.
  detailContent: string;

  priceToUnlock: number;
}

/**
 * Payload expert gửi khi apply vào một job post.
 */
export interface ExpertApplicationRequest {
  expectedPrice: number;
  estimatedTimeline: string;
  shortMessage: string | null;

  // Expert có thể apply mà không đính kèm proposal.
  proposal?: ExpertProposalRequest | null;

  createAt?: string | null;
  updateAt?: string | null;
}

/**
 * Proposal backend trả về cho client hoặc expert.
 * detailContent có thể null khi client chưa mở khóa proposal.
 */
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

/**
 * Một application hoàn chỉnh backend trả về.
 */
export interface ExpertApplicationResponse {
  applicationId?: number | null;
  jobPostId?: number | null;
  expertProfileId?: number | null;
  expertName?: string | null;
  expectedPrice?: number | null;
  estimatedTimeline?: string | null;
  shortMessage?: string | null;

  // Proposal có thể không tồn tại.
  proposal?: ExpertProposalResponse | null;

  createAt?: string | null;
  updateAt?: string | null;
}

/**
 * Biến đầu vào của mutation submit:
 * jobPostId đi trên URL, payload đi trong request body.
 */
export interface SubmitJobApplicationVariables {
  jobPostId: number;
  payload: ExpertApplicationRequest;
}

/**
 * Response của GET /applications/job-posts/{jobPostId}/applications.
 */
export type JobPostApplicationsResponse = ExpertApplicationResponse[];

/**
 * Dữ liệu tối thiểu dialog cần từ một job post.
 */
export type JobPostBasicInfo = {
  jobPostId: number;
  title: string;
  requirementDescription: string;
  businessGoal: string;
  mainFeatures: string;
  budgets: number;
  timeLine: string;
};

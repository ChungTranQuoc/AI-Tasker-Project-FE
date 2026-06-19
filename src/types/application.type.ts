

//Payload Proposal chính xác theo DTO ExpertProposalRequest của backend

export interface ExpertProposalRequest {
  title: string;

  //backend nhận String, không nhận string[]
  technologies: string | null;

  //đây là HTML string
  detailContent: string;

  priceToUnlock: number;
}

//Payload gửi lên endpoint submit application

export interface ExpertApplicationRequest {
  expectedPrice: number;
  estimatedTimeline: string;
  shortMessage: string | null;

  //Proposal có thể không tồn tại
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
  expectedPrice?: number | null;
  estimatedTimeline?: string | null;
  shortMessage?: string | null;

  // Proposal có thể không tồn tại.
  proposal?: ExpertProposalResponse | null;

  createAt?: string | null;
  updateAt?: string | null;
}

// kiểu dữ liệu mutation cần
// - jobPostId dùng trên URL
// - payload dùng trên request body
export interface SubmitJobApplicationVariables {
    jobPostId: number;
    payload: ExpertApplicationRequest;
}
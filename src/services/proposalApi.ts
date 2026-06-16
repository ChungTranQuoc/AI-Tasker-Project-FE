import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { ProposalResponse } from "@/types/proposal.type";
import type { CreateProposalFormValues } from "@/validation/createProposal";

export const proposalApi = {
  createProposal: async (
    jobPostId: number,
    payload: CreateProposalFormValues,
  ): Promise<ProposalResponse> => {
    const res = await api.post<APIResponse<ProposalResponse>>(
      `/job-posts/${jobPostId}/proposals`,
      payload,
    );

    return res.data.result;
  },
};

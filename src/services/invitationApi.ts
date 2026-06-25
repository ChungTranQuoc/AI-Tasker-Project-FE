import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  InvitationAcceptRequest,
  InvitationCreateRequest,
  InvitationResponse,
} from "@/types/invitation.type";

export const invitationApi = {
  /**
   * Gửi lời mời hợp tác từ client tới expert đã apply.
   */
  createInvitation: async (
    payload: InvitationCreateRequest,
  ): Promise<InvitationResponse> => {
    const response = await api.post<APIResponse<InvitationResponse>>(
      "/invitations",
      payload,
    );

    return response.data.result;
  },

  getMyExpertInvitations: async (): Promise<InvitationResponse[]> => {
    const response = await api.get<APIResponse<InvitationResponse[]>>(
      "/invitations/expert/my",
    );
    return response.data.result ?? [];
  },

  acceptInvitation: async (
    invitationId: number,
  ): Promise<InvitationResponse> => {
    const payload: InvitationAcceptRequest = {
      expertAcceptedTerms: true,
    };

    const response = await api.post<APIResponse<InvitationResponse>>(
      `/invitations/${invitationId}/accept`,
      payload,
    );

    return response.data.result;
  },

  rejectInvitation: async (
    invitationId: number,
  ): Promise<InvitationResponse> => {
    const response = await api.post<APIResponse<InvitationResponse>>(
      `/invitations/${invitationId}/reject`,
    );

    return response.data.result;
  },
};

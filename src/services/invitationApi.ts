import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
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
};

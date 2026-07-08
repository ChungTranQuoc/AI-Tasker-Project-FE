import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { clientInvitationsQueryKey } from "@/hooks/useInvitations";
import { invitationApi } from "@/services/invitationApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  InvitationCreateRequest,
  InvitationResponse,
} from "@/types/invitation.type";

type UseCreateInvitationOptions = {
  onSuccess?: (invitation: InvitationResponse) => void;
};

/**
 * Mutation gửi invitation và đồng bộ lại các query liên quan.
 */
export function useCreateInvitation(
  options: UseCreateInvitationOptions = {},
) {
  const queryClient = useQueryClient();

  return useMutation<
    InvitationResponse,
    ApiError,
    InvitationCreateRequest
  >({
    mutationFn: invitationApi.createInvitation,
    onSuccess: async (invitation) => {
      toast.success("Invitation sent successfully");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: clientInvitationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            "job-post-applications",
            invitation.jobPostId,
          ],
        }),
      ]);

      options.onSuccess?.(invitation);
    },
    onError: (error) => {
      const message =
        error.response?.data?.messages ??
        error.response?.data?.message ??
        "Failed to send invitation";

      toast.error(message);
    },
  });
}

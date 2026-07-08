import { invitationApi } from "@/services/invitationApi";
import type { ApiError } from "@/types/ApiError.type";
import type { InvitationResponse } from "@/types/invitation.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const clientInvitationsQueryKey = ["client-invitations", "my"] as const;
export const expertInvitationsQueryKey = ["expert-invitations", "my"] as const;

export const useClientInvitations = (enabled = true) => {
  return useQuery({
    queryKey: clientInvitationsQueryKey,
    queryFn: invitationApi.getMyClientInvitations,
    enabled,
    staleTime: 0,
    refetchOnMount: "always",
  });
};

export const useExpertInvitations = () => {
  return useQuery({
    queryKey: expertInvitationsQueryKey,
    queryFn: invitationApi.getMyExpertInvitations,
  });
};

function getInvitationErrorMessage(error: ApiError, fallback: string) {
  return (
    error.response?.data?.messages ??
    error.response?.data?.message ??
    fallback
  );
}

export const useAcceptInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation<InvitationResponse, ApiError, number>({
    mutationFn: invitationApi.acceptInvitation,
    onSuccess: async (invitation) => {
      toast.success("Invitation accepted successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: expertInvitationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: clientInvitationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: ["job-posts"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["my-job-posts"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["job-post-applications", invitation.jobPostId],
        }),
      ]);
    },
    onError: (error) => {
      toast.error(
        getInvitationErrorMessage(error, "Failed to accept invitation"),
      );
    },
  });
};

export const useRejectInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation<InvitationResponse, ApiError, number>({
    mutationFn: invitationApi.rejectInvitation,
    onSuccess: async () => {
      toast.success("Invitation rejected successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: expertInvitationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: clientInvitationsQueryKey,
        }),
      ]);
    },
    onError: (error) => {
      toast.error(
        getInvitationErrorMessage(error, "Failed to reject invitation"),
      );
    },
  });
};

export const useDeleteInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, number>({
    mutationFn: invitationApi.deleteInvitation,
    onSuccess: async () => {
      toast.success("Invitation deleted successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: expertInvitationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: clientInvitationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: ["my-projects"],
        }),
      ]);
    },
    onError: (error) => {
      toast.error(
        getInvitationErrorMessage(error, "Failed to delete invitation"),
      );
    },
  });
};

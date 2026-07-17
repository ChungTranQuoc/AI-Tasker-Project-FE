import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  AdminDisputeFilterRequest,
  CreateDisputeRequest,
  DisputeResponse,
  ResolveDisputeRequest,
} from "@/types/dispute.type";
import type { PaginationResult } from "@/types/pagination.type";

export const disputeApi = {
  createProjectDispute: async (
    projectId: number,
    payload: CreateDisputeRequest,
  ): Promise<DisputeResponse> => {
    const res = await api.post<APIResponse<DisputeResponse>>(
      `/disputes/projects/${projectId}`,
      payload,
    );

    return res.data.result;
  },

  filterAdminDisputes: async (
    payload: AdminDisputeFilterRequest,
  ): Promise<PaginationResult<DisputeResponse>> => {
    const res = await api.post<APIResponse<PaginationResult<DisputeResponse>>>(
      "/disputes/admin/filter",
      payload,
    );

    return res.data.result;
  },

  getMyDisputes: async (): Promise<DisputeResponse[]> => {
    const res = await api.get<APIResponse<DisputeResponse[]>>("/disputes/my");

    return res.data.result;
  },

  resolveDispute: async ({
    disputeId,
    payload,
  }: {
    disputeId: number;
    payload: ResolveDisputeRequest;
  }): Promise<DisputeResponse> => {
    const res = await api.patch<APIResponse<DisputeResponse>>(
      `/disputes/admin/${disputeId}/resolve`,
      payload,
    );

    return res.data.result;
  },
};

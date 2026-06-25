import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { ProjectPaymentResponse } from "@/types/payment.type";


export const paymentApi = {
    createSepayInvitationPayment: async (invitationId : number) : Promise<ProjectPaymentResponse> => {

        const response = await api.post<APIResponse<ProjectPaymentResponse>>(`/invitations/${invitationId}/payments`);
        return response.data.result;
    }
}
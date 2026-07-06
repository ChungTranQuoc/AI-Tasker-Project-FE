import api from "@/configs/api";
import type {
  AIService,
  AIServiceFilterRequest,
  ClientServiceResponse,
} from "@/types/aiService.type";
import type { APIResponse } from "@/types/auth";
import type { Category } from "@/types/category";
import type { PurchaseResponse } from "@/types/payment.type";
import type { Skill } from "@/types/skill";
import type { PaginationResult } from "@/types/pagination.type";
import type { CreateAIServiceFormValues } from "@/validation/createAIService";
import { uploadServiceImage } from "@/services/uploadServiceImage";
import { uploadServiceVideo } from "@/services/uploadServiceVideo";

export type AIServiceResponse = {
  serviceName: string;
  serviceDescription: string;
  serviceFee: number;
  currency?: string;
  serviceImage: string;
  videoDemo: string;
  serviceStatus: string;
  category: Category;
  skills: Skill[];
};

const getDownloadFileName = (contentDisposition?: string) => {
  if (!contentDisposition) {
    return null;
  }

  const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    return decodeURIComponent(utf8Match[1]);
  }

  const filenameMatch = contentDisposition.match(/filename="?([^";]+)"?/i);
  return filenameMatch?.[1] ? decodeURIComponent(filenameMatch[1]) : null;
};

export const aiServiceApi = {
  createAIService: async (
    payload: CreateAIServiceFormValues,
  ): Promise<AIService> => {
    const formData = new FormData();
    formData.append("serviceName", payload.serviceName);
    formData.append("serviceDescription", payload.serviceDescription);
    formData.append("serviceFee", String(payload.serviceFee));

    if (payload.serviceImage) {
      const imageUrl = await uploadServiceImage(payload.serviceImage);
      formData.append("serviceImage", imageUrl);
    }

    if (payload.videoDemo) {
      const videoUrl = await uploadServiceVideo(payload.videoDemo);
      formData.append("videoDemo", videoUrl);
    }

    if (payload.selectedCategoryId > 0) {
      formData.append(
        "selectedCategoryId",
        String(payload.selectedCategoryId),
      );
    }

    payload.selectedSkillIds.forEach((skillId) => {
      formData.append("selectedSkillIds", String(skillId));
    });

    if (payload.docFile) {
      formData.append("docFile", payload.docFile);
    }

    if (payload.sourceFile) {
      formData.append("sourceFile", payload.sourceFile);
    }

    const res = await api.post<APIResponse<AIService>>(
      "/expert-Service/Creatservice",
      formData,
    );

    return res.data.result;
  },

  getPublicAIServices: async (): Promise<AIService[]> => {
    const res = await api.get<APIResponse<AIService[]>>(
      "/expert-Service/public",
    );

    return res.data.result ?? [];
  },


  filterPublicAIServices: async (
    payload: AIServiceFilterRequest,
  ): Promise<PaginationResult<AIService>> => {
    const res = await api.post<APIResponse<PaginationResult<AIService>>>(
      "/expert-Service/public/filter",
      payload,
    );

    return res.data.result;
  },
  getPublicAIServiceDetail: async (serviceId: number): Promise<AIService> => {
    const res = await api.get<APIResponse<AIService>>(
      `/expert-Service/public/${serviceId}`,
    );

    return res.data.result;
  },

  getMyAIServices: async (): Promise<AIService[]> => {
    const res = await api.get<APIResponse<AIService[]>>(
      "/expert-Service/my",
    );

    return res.data.result ?? [];
  },

  purchaseAIService: async (serviceId: number): Promise<PurchaseResponse> => {
    const res = await api.post<APIResponse<PurchaseResponse>>(
      `/expert-Service/${serviceId}/purchase`,
    );

    return res.data.result;
  },

  getMyPurchasedAIServices: async (): Promise<ClientServiceResponse[]> => {
    const res = await api.get<APIResponse<ClientServiceResponse[]>>(
      "/expert-Service/client/my",
    );

    return res.data.result ?? [];
  },

  downloadServiceFile: async ({
    serviceId,
    serviceFileId,
    kind,
  }: {
    serviceId: number;
    serviceFileId: number;
    kind: "instruction" | "product";
  }): Promise<{ blob: Blob; fileName: string | null }> => {
    const response = await api.get<Blob>(
      `/expert-Service/${serviceId}/files/${serviceFileId}/download`,
      {
        params: { kind },
        responseType: "blob",
      },
    );

    return {
      blob: response.data,
      fileName: getDownloadFileName(response.headers["content-disposition"]),
    };
  },

  getAdminReviewQueue: async (): Promise<AIService[]> => {
    const res = await api.get<APIResponse<AIService[]>>(
      "/expert-Service/admin/review-queue",
    );

    return res.data.result ?? [];
  },

  approveAIService: async (serviceId: number): Promise<AIService> => {
    const res = await api.patch<APIResponse<AIService>>(
      `/expert-Service/admin/${serviceId}/accept`,
    );

    return res.data.result;
  },

  rejectAIService: async ({
    serviceId,
    rejectionReason,
  }: {
    serviceId: number;
    rejectionReason: string;
  }): Promise<AIService> => {
    const res = await api.patch<APIResponse<AIService>>(
      `/expert-Service/admin/${serviceId}/reject`,
      { rejectionReason },
    );

    return res.data.result;
  },

  resubmitAIService: async (serviceId: number): Promise<AIService> => {
    const res = await api.patch<APIResponse<AIService>>(
      `/expert-Service/${serviceId}/resubmit`,
    );

    return res.data.result;
  },
};

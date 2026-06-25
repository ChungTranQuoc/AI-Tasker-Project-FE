import api from "@/configs/api";
import type { AIService } from "@/types/aiService.type";
import type { APIResponse } from "@/types/auth";
import type { UpdateAIServiceFormValues } from "@/validation/updateAIService";
import { uploadServiceImage } from "@/services/uploadServiceImage";
import { uploadServiceVideo } from "@/services/uploadServiceVideo";

export type UpdateAIServicePayload = UpdateAIServiceFormValues & {
  currentServiceImage?: string;
  currentVideoDemo?: string;
};

export const updateAIServiceApi = {
  getServiceDetail: async (serviceId: number): Promise<AIService> => {
    const res = await api.get<APIResponse<AIService>>(
      `/expert-Service/my/${serviceId}`,
    );

    return res.data.result;
  },

  updateAIService: async (
    serviceId: number,
    payload: UpdateAIServicePayload,
  ): Promise<AIService> => {
    const formData = new FormData();
    formData.append("serviceName", payload.serviceName);
    formData.append("serviceDescription", payload.serviceDescription);
    formData.append("serviceFee", String(payload.serviceFee));

    const serviceImageUrl = payload.serviceImage
      ? await uploadServiceImage(payload.serviceImage)
      : payload.currentServiceImage?.trim();
    if (serviceImageUrl) {
      formData.append("serviceImage", serviceImageUrl);
    }

    const videoDemoUrl = payload.videoDemo
      ? await uploadServiceVideo(payload.videoDemo)
      : payload.currentVideoDemo?.trim();
    if (videoDemoUrl) {
      formData.append("videoDemo", videoDemoUrl);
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

    const res = await api.put<APIResponse<AIService>>(
      `/expert-Service/${serviceId}`,
      formData,
    );

    return res.data.result;
  },
};

import type { ExpertApplicationRequest } from "@/types/application.type";
import { plainTextToHtml, serializeTechnologies } from "@/utils/proposalContent";
import type {
  ApplicationFormValues,
  ProposalFormValues,
} from "@/validation/jobApplication";
import { formatTimeline } from "@/utils/timeline";

/**
 * Chuyển dữ liệu từ hai form phía frontend thành payload backend yêu cầu.
 * Hàm thuần giúp logic chuyển đổi dễ kiểm thử và không phụ thuộc React.
 */
export function buildApplicationPayload(
  applicationValues: ApplicationFormValues,
  attachedProposal: ProposalFormValues | null,
): ExpertApplicationRequest {
  return {
    expectedPrice: applicationValues.expectedPrice,
    estimatedTimeline: formatTimeline(
      applicationValues.estimatedTimelineValue,
      applicationValues.estimatedTimelineUnit,
    ),

    // Backend validate chuỗi rỗng như lỗi, vì vậy gửi null khi không có message.
    shortMessage: applicationValues.shortMessage?.trim() || null,

    // Proposal chỉ được gửi sau khi người dùng submit Proposal Form thành công.
    proposal: attachedProposal
      ? {
          title: attachedProposal.title.trim(),
          technologies: serializeTechnologies(attachedProposal.technologies),
          detailContent: plainTextToHtml(attachedProposal.detailContent),
          priceToUnlock: attachedProposal.priceToUnlock,
        }
      : undefined,
  };
}

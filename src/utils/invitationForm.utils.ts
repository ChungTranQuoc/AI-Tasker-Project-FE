import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";
import type { InvitationCreateRequest } from "@/types/invitation.type";
import { formatTimeline, parseTimeline } from "@/utils/timeline";
import type { InvitationFormValues } from "@/validation/invitation";

/**
 * Tạo dữ liệu mặc định cho form từ job post và application được chọn.
 */
export function createInvitationDefaultValues(
  jobPost: JobPostBasicInfo,
  application: ExpertApplicationResponse,
): InvitationFormValues {
  const timeline = parseTimeline(
    application.estimatedTimeline || jobPost.timeLine,
  );

  return {
    applicationId: application.applicationId ?? 0,
    projectTitle: jobPost.title,
    finalRequirement:
      jobPost.requirementDescription ||
      "Complete the requirements agreed in this invitation.",
    expectedOutput:
      jobPost.mainFeatures ||
      "Deliver a tested and documented working solution.",
    acceptanceCriteria:
      jobPost.businessGoal ||
      "The delivered solution must satisfy the agreed requirements and pass client review.",
    finalOfferedPrice:
      application.expectedPrice ?? jobPost.budgets ?? 0,
    finalTimelineValue: timeline.value,
    finalTimelineUnit: timeline.unit,
    clientAcceptedTerms: false,
  };
}

/**
 * Chuẩn hóa form thành payload API sau khi validation thành công.
 */
export function buildInvitationPayload(
  values: InvitationFormValues,
): InvitationCreateRequest {
  return {
    applicationId: values.applicationId,
    projectTitle: values.projectTitle.trim(),
    finalRequirement: values.finalRequirement.trim(),
    expectedOutput: values.expectedOutput.trim(),
    acceptanceCriteria: values.acceptanceCriteria.trim(),
    finalOfferedPrice: values.finalOfferedPrice,
    finalTimeline: formatTimeline(
      values.finalTimelineValue,
      values.finalTimelineUnit,
    ),
    // Schema đã bắt buộc true trước khi hàm này được gọi.
    clientAcceptedTerms: true,
  };
}

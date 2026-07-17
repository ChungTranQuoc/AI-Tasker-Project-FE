import type { CreateJobPostAiDraftPayload } from "@/features/job-post/types/createJobPostAiDraftPayload.type";
import { formatTimeline } from "@/utils/timeline";
import type { CreateJobPostFormValues } from "@/validation/createJobPost";

export const buildCreateJobPostAiDraftPayload = (
  values: CreateJobPostFormValues,
  title: string,
): CreateJobPostAiDraftPayload => ({
  title: title.trim(),
  requirementDescription: values.requirementDescription.trim() || undefined,
  businessGoal: values.businessGoal.trim() || undefined,
  mainFeatures: values.mainFeatures.trim() || undefined,
  budgets: values.budgets > 0 ? values.budgets : undefined,
  timeLine:
    values.timeLineValue && values.timeLineValue > 0
      ? formatTimeline(values.timeLineValue, values.timeLineUnit)
      : undefined,
  selectedSkillIds: values.selectedSkillIds.length
    ? values.selectedSkillIds
    : undefined,
});

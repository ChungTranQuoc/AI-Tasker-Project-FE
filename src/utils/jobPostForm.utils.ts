import type { CreateJobPostPayload } from "@/types/jobpost.type";
import { formatTimeline } from "@/utils/timeline";
import type { CreateJobPostFormValues } from "@/validation/createJobPost";

/**
 * Keep the form easy to edit while preserving the backend contract:
 * the API still receives one canonical timeline string.
 */
export function buildCreateJobPostPayload(
  values: CreateJobPostFormValues,
): CreateJobPostPayload {
  const { timeLineValue, timeLineUnit, ...jobPostValues } = values;

  return {
    ...jobPostValues,
    timeLine: formatTimeline(timeLineValue, timeLineUnit),
  };
}

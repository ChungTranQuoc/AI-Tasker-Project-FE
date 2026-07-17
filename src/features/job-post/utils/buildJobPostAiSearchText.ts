import type { CreateJobPostAiDraftPayload } from "@/features/job-post/types/createJobPostAiDraftPayload.type";
import type { Skill } from "@/types/skill";

export const buildJobPostAiSearchText = (
  values: CreateJobPostAiDraftPayload,
  selectedSkills: Array<Pick<Skill, "skillName"> | string>,
) =>
  [
    values.title,
    values.requirementDescription,
    values.businessGoal,
    values.mainFeatures,
    values.budgets == null ? "" : String(values.budgets),
    values.timeLine,
    selectedSkills
      .map((skill) => (typeof skill === "string" ? skill : skill.skillName))
      .filter(Boolean)
      .join(", "),
  ]
    .filter(Boolean)
    .join(" ");

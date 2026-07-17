export type CreateJobPostAiDraftPayload = {
  title: string;
  requirementDescription?: string;
  businessGoal?: string;
  mainFeatures?: string;
  budgets?: number;
  timeLine?: string;
  selectedSkillIds?: number[];
};

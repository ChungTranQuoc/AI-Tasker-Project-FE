import type { MilestoneStep } from "@/types/project.type";

export type FinalChecks = {
  deliverables: boolean;
  sourceCode: boolean;
  release: boolean;
};

export const emptyFinalChecks: FinalChecks = {
  deliverables: false,
  sourceCode: false,
  release: false,
};

export const stepLabels: Record<MilestoneStep, string> = {
  DOCUMENT: "Milestone 1: Document Review",
  SOURCE_CODE: "Milestone 2: Development",
  FINAL_CONFIRMATION: "Milestone 3: Final Acceptance",
};

export const milestoneStatusStyles: Record<string, string> = {
  WAITING_EXPERT_SUBMIT: "border-amber-200 bg-amber-50 text-amber-700",
  WAITING_CLIENT_REVIEW: "border-orange-200 bg-orange-50 text-orange-700",
  REVISION_REQUESTED: "border-orange-200 bg-orange-50 text-orange-700",
  COMPLETED: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

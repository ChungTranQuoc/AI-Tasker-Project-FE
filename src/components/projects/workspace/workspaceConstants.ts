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
  DOCUMENT: "Cột mốc 1: Xem xét tài liệu",
  SOURCE_CODE: "Cột mốc 2: Phát triển",
  FINAL_CONFIRMATION: "Cột mốc 3: Nghiệm thu cuối",
};

export const milestoneStatusStyles: Record<string, string> = {
  WAITING_EXPERT_SUBMIT: "border-amber-200 bg-amber-50 text-amber-700",
  WAITING_CLIENT_REVIEW: "border-orange-200 bg-orange-50 text-orange-700",
  REVISION_REQUESTED: "border-orange-200 bg-orange-50 text-orange-700",
  COMPLETED: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

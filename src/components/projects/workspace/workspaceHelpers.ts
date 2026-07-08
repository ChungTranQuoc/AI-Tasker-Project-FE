import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import type {
  MilestoneStatus,
  MilestoneStep,
  ProjectCard,
  ProjectDeliverable,
  ProjectMilestone,
  ProjectStep,
} from "@/types/project.type";

export const formatStatus = (status?: string | null) =>
  status ? status.replaceAll("_", " ") : "N/A";

export const formatDate = (value?: string | null) => {
  if (!value) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
};

export const formatMoney = (value?: number | null) => {
  if (value == null) {
    return "N/A";
  }

  return `${value.toLocaleString("vi-VN")} VND`;
};

export const getFileUrl = (fileUrl?: string | null) => {
  if (!fileUrl) {
    return null;
  }

  if (/^https?:\/\//i.test(fileUrl)) {
    return fileUrl;
  }

  // File upload được serve ngoài /api, còn axios đang dùng VITE_API_URL có /api.
  const apiBase = String(import.meta.env.VITE_API_URL ?? "").replace(
    /\/api\/?$/,
    "",
  );
  return `${apiBase}${fileUrl.startsWith("/") ? "" : "/"}${fileUrl}`;
};

export const getProjectFromState = (state: unknown): ProjectCard | null => {
  // Chưa có endpoint project detail nên tạm truyền data card từ trang danh sách.
  if (
    state &&
    typeof state === "object" &&
    "project" in state &&
    typeof (state as { project?: unknown }).project === "object"
  ) {
    return (state as { project: ProjectCard }).project;
  }

  return null;
};

export const getStepStatus = (
  step: MilestoneStep,
  milestone: ProjectMilestone,
): ProjectStep["status"] => {
  if (milestone.status === "COMPLETED") {
    return "DONE";
  }

  if (step === "DOCUMENT" && milestone.step1ApprovedAt) {
    return "DONE";
  }
  if (step === "SOURCE_CODE" && milestone.step2ApprovedAt) {
    return "DONE";
  }
  if (step === "FINAL_CONFIRMATION" && milestone.finalApprovedAt) {
    return "DONE";
  }

  return step === milestone.currentStep ? "CURRENT" : "LOCKED";
};

export const buildWorkspaceSteps = (
  project: ProjectCard | null,
  milestone?: ProjectMilestone,
): ProjectStep[] => {
  if (!milestone) {
    if (project?.steps?.length) {
      return project.steps;
    }

    return [
      { code: "DOCUMENT", label: stepLabels.DOCUMENT, status: "CURRENT" },
      { code: "SOURCE_CODE", label: stepLabels.SOURCE_CODE, status: "LOCKED" },
      {
        code: "FINAL_CONFIRMATION",
        label: stepLabels.FINAL_CONFIRMATION,
        status: "LOCKED",
      },
    ];
  }

  return (Object.keys(stepLabels) as MilestoneStep[]).map((step) => ({
    code: step,
    label:
      step === milestone.currentStep ? milestone.currentStepTitle : stepLabels[step],
    status: getStepStatus(step, milestone),
  }));
};

export const getLatestDeliverable = (
  deliverables: ProjectDeliverable[],
  milestone?: ProjectMilestone,
) => {
  if (!milestone) {
    return deliverables[0];
  }

  const deliverableStep =
    milestone.currentStep === "FINAL_CONFIRMATION"
      ? "SOURCE_CODE"
      : milestone.currentStep;

  return deliverables.find(
    (deliverable) => deliverable.step === deliverableStep,
  );
};

export const getProgressValue = (steps: ProjectStep[]) => {
  if (!steps.length) {
    return 0;
  }

  const doneCount = steps.filter((step) => step.status === "DONE").length;
  return Math.round((doneCount / steps.length) * 100);
};

export const getExpertWaitingText = (milestone?: ProjectMilestone) => {
  if (!milestone) {
    return "Milestone data is loading.";
  }

  if (milestone.status === "COMPLETED") {
    return "This project is completed.";
  }

  if (milestone.currentStep === "FINAL_CONFIRMATION") {
    return "Final acceptance is waiting for client confirmation.";
  }

  if (milestone.status === "WAITING_CLIENT_REVIEW") {
    return "Your latest deliverable is waiting for client review.";
  }

  return "No upload action is available in the current status.";
};

export const getClientWaitingText = (milestone?: ProjectMilestone) => {
  if (!milestone) {
    return "Milestone data is loading.";
  }

  if (milestone.status === "COMPLETED") {
    return "This project is completed.";
  }

  if (milestone.currentStep === "FINAL_CONFIRMATION") {
    return milestone.status === "WAITING_CLIENT_REVIEW"
      ? "Review the approved source code one final time, then confirm completion to release escrow."
      : "Final acceptance is waiting for client confirmation.";
  }

  const waitingByStatus: Record<MilestoneStatus, string> = {
    WAITING_EXPERT_SUBMIT: "The expert has not submitted this milestone yet.",
    WAITING_CLIENT_REVIEW: "A deliverable is ready for your review.",
    REVISION_REQUESTED: "Revision has been requested. Waiting for expert resubmission.",
    COMPLETED: "This project is completed.",
  };

  return waitingByStatus[milestone.status];
};

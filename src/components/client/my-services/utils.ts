import type { ClientServiceResponse } from "@/types/aiService.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

export const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

export const formatMoney = (value?: number | null) => {
  if (value == null) return "N/A";

  return value.toLocaleString("vi-VN") + " VND";
};

export const formatStatus = (value?: string | null) =>
  value ? value.replaceAll("_", " ") : "N/A";

export const getPurchasedDescription = (item: ClientServiceResponse) =>
  item.description ??
  item.serviceDescription ??
  item.expertService?.serviceDescription ??
  null;

export const getPurchasedProductFile = (item: ClientServiceResponse) =>
  item.serviceFile ??
  item.serviceFileResponse?.productFile ??
  item.expertService?.serviceFileResponse?.productFile ??
  null;

export const getPurchasedInstructionFile = (item: ClientServiceResponse) =>
  item.instructionFile ??
  item.serviceFileResponse?.fileContent ??
  item.expertService?.serviceFileResponse?.fileContent ??
  null;

export const getPurchasedVideoDemo = (item: ClientServiceResponse) =>
  item.videoDemo ?? item.expertService?.videoDemo ?? null;

export const getPurchasedServiceType = (item: ClientServiceResponse) =>
  item.serviceType ??
  item.category?.categoryName ??
  item.expertService?.category?.categoryName ??
  null;

export const isCompletedProject = (project: ProjectCardType) =>
  project.workflowStatus === "COMPLETED" ||
  project.projectStatus === "COMPLETED" ||
  project.milestoneStatus === "COMPLETED" ||
  Boolean(project.completedAt);

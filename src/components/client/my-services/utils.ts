import type { ClientServiceResponse } from "@/types/aiService.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

export const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

export const formatMoney = (value?: number | null) => {
  if (value == null) return "N/A";

  return value.toLocaleString("vi-VN") + " VND";
};

export const formatCurrency = (
  value?: number | null,
  currency?: string | null,
) => {
  if (value == null) return "N/A";

  return value.toLocaleString("vi-VN") + " " + (currency || "VND");
};

const statusLabels: Record<string, string> = {
  ACTIVE: "Đang hoạt động",
  CANCELED: "Đã hủy",
  COMPLETED: "Đã hoàn thành",
  DISPUTED: "Đang tranh chấp",
  HELD: "Đang được giữ",
  OPEN: "Đang mở",
  PENDING: "Đang chờ",
  REJECTED: "Đã từ chối",
  RELEASED: "Đã giải ngân",
};

export const formatStatus = (value?: string | null) =>
  value ? statusLabels[value] ?? value.replaceAll("_", " ") : "N/A";

export const getPurchasedDescription = (item: ClientServiceResponse) =>
  item.description ??
  item.serviceDescription ??
  item.expertService?.serviceDescription ??
  null;

export const getPurchasedImage = (item: ClientServiceResponse) =>
  item.serviceImage ?? item.expertService?.serviceImage ?? null;

export const getPurchasedFee = (item: ClientServiceResponse) =>
  item.serviceFee ?? item.expertService?.serviceFee ?? null;

export const getPurchasedCurrency = (item: ClientServiceResponse) =>
  item.currency ?? item.expertService?.currency ?? null;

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

const normalizeServiceTypeLabel = (value?: string | null) => {
  if (!value) return null;

  const trimmed = value.trim();
  return trimmed.toLowerCase() === "computer version"
    ? "Computer Vision"
    : trimmed;
};

export const getPurchasedServiceType = (item: ClientServiceResponse) =>
  normalizeServiceTypeLabel(
    item.serviceType ??
      item.category?.categoryName ??
      item.expertService?.category?.categoryName,
  );

export const getPurchasedServiceFileId = (item: ClientServiceResponse) =>
  item.serviceFileResponse?.serviceFileId ??
  item.expertService?.serviceFileResponse?.serviceFileId ??
  null;

export const getPurchasedSkills = (item: ClientServiceResponse) =>
  item.skills ?? item.expertService?.skills ?? [];

export const isCompletedProject = (project: ProjectCardType) =>
  project.workflowStatus === "COMPLETED" ||
  project.projectStatus === "COMPLETED" ||
  ((project.workflowStatus === "CANCELED" ||
    project.projectStatus === "CANCELED") &&
    project.sourceType === "PROJECT" &&
    Boolean(project.projectId)) ||
  project.milestoneStatus === "COMPLETED" ||
  Boolean(project.completedAt);

import { formatStatusLabel } from "@/lib/statusLabel";
import { ROUTES } from "@/models/routePath";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

export function formatStatus(status: string) {
  return formatStatusLabel(status);
}

export function getClientProjectPath(projectId?: number | null) {
  const projectsPath = `${ROUTES.CLIENT_PAGE}/${ROUTES.PROJECTS_DASHBOARD}`;

  return projectId
    ? `${projectsPath}/${projectId}/workspace`
    : projectsPath;
}

export function getExpertLabel(invitation: InvitationResponse) {
  return invitation.expertName?.trim() || "Chuyên gia không xác định";
}

export function canDeleteInvitation(invitation: InvitationResponse) {
  return invitation.invitationStatus !== "PENDING";
}

export function canHavePaymentDeadline(invitation: InvitationResponse) {
  return ["ACCEPTED", "PAYMENT_EXPIRED"].includes(invitation.invitationStatus);
}

export function getPaymentDeadline(invitation: InvitationResponse) {
  return invitation.paymentDeadline ?? null;
}

export function isPaymentDeadlineExpired(invitation: InvitationResponse) {
  const paymentDeadline = getPaymentDeadline(invitation);
  if (!paymentDeadline) {
    return false;
  }

  const deadlineTime = new Date(paymentDeadline).getTime();
  return Number.isNaN(deadlineTime) ? false : deadlineTime <= Date.now();
}

export function formatDateTime(value?: string | null) {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

export function isFundedProject(project: ProjectCardType) {
  const projectStatus = String(
    project.projectStatus ?? project.workflowStatus ?? "",
  ).toUpperCase();
  const escrowStatus = String(
    project.escrowStatus ?? project.paymentStatus ?? "",
  ).toUpperCase();

  return Boolean(project.projectId) && (
    project.canOpenWorkspace ||
    ["ACTIVE", "COMPLETED"].includes(projectStatus) ||
    ["HELD", "RELEASED"].includes(escrowStatus)
  );
}

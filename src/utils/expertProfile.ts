import type { ExpertProfile } from "@/models/expertProfile";
import type { ExpertVerificationStatus } from "@/types/expert-verification.type";

export function formatExpertCategory(category: ExpertProfile["category"]) {
  if (!category) return "";
  if (typeof category === "string") return category;
  return category.categoryName ?? "";
}

export function formatExpertSkills(skills: ExpertProfile["skills"]) {
  if (!skills) return "";
  if (typeof skills === "string") return skills;
  return skills.map((skill) => skill.skillName).filter(Boolean).join(", ");
}

export function getExpertVerificationStatus(
  expertProfile?: ExpertProfile | null,
): ExpertVerificationStatus | null {
  return expertProfile?.verification?.verificationStatus ?? null;
}

export function isExpertVerified(expertProfile?: ExpertProfile | null) {
  return getExpertVerificationStatus(expertProfile) === "VERIFIED";
}

export function getExpertVerificationMessage(
  expertProfile?: ExpertProfile | null,
) {
  const status = getExpertVerificationStatus(expertProfile);

  if (status === "VERIFIED") {
    return "Your expert certificate has been verified.";
  }

  if (status === "REJECTED") {
    return "Your expert certificate was rejected. Please resubmit an updated certificate before using expert features.";
  }

  if (status === "SUBMITTED") {
    return "Your expert certificate is waiting for admin review.";
  }

  return "Submit a certificate and wait for admin verification before using expert features.";
}

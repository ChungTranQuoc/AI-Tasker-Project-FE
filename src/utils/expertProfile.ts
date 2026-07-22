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
    return "Chứng chỉ chuyên gia của bạn đã được xác minh.";
  }

  if (status === "REJECTED") {
    return "Chứng chỉ chuyên gia của bạn đã bị từ chối. Vui lòng gửi lại chứng chỉ cập nhật trước khi sử dụng các tính năng chuyên gia.";
  }

  if (status === "SUBMITTED") {
    return "Chứng chỉ chuyên gia của bạn đang chờ quản trị viên xét duyệt.";
  }

  return "Hãy gửi chứng chỉ và chờ quản trị viên xác minh trước khi sử dụng các tính năng chuyên gia.";
}

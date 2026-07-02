import type { ExpertApplicationResponse } from "@/types/application.type";

import type { ApplicationsTab } from "../components/client/my-job-posts/job-post-applications/jobPostApplications.types";

const ALLOWED_PROPOSAL_TAGS = new Set([
  "P",
  "BR",
  "STRONG",
  "B",
  "EM",
  "I",
  "S",
  "U",
  "UL",
  "OL",
  "LI",
  "H1",
  "H2",
  "H3",
  "H4",
  "BLOCKQUOTE",
  "CODE",
  "PRE",
  "HR",
]);

const DANGEROUS_PROPOSAL_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "IFRAME",
  "OBJECT",
  "EMBED",
  "LINK",
  "META",
  "FORM",
]);

/**
 * Chuyển chuỗi technologies từ API thành danh sách badge.
 * Set loại bỏ giá trị trùng để React không gặp duplicate key.
 */
export function parseTechnologies(
  technologies: string | null | undefined,
): string[] {
  if (!technologies) return [];

  return [
    ...new Set(
      technologies
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean),
    ),
  ];
}

/**
 * Tạo ký tự thay thế cho avatar khi expert chưa có ảnh đại diện.
 */
export function getAvatarFallback(
  expertName: string | null | undefined,
): string {
  const normalizedName = expertName?.trim();
  return normalizedName ? normalizedName.charAt(0).toUpperCase() : "?";
}

/**
 * Format số tiền thống nhất cho application và proposal.
 */
export function formatVnd(value: number | null | undefined): string {
  return `${new Intl.NumberFormat("vi-VN").format(value ?? 0)} VND`;
}

/**
 * Lọc application theo tab đang được chọn.
 */
export function filterApplicationsByTab(
  applications: ExpertApplicationResponse[],
  activeTab: ApplicationsTab,
): ExpertApplicationResponse[] {
  if (activeTab === "unlocked") {
    return applications.filter(isApplicationProposalUnlocked);
  }

  return applications;
}

export function isApplicationProposalUnlocked(
  application: ExpertApplicationResponse,
): boolean {
  const proposal = application.proposal;

  return proposal?.isUnlocked === true || Boolean(proposal?.detailContent);
}

/**
 * Tạo key ổn định cho React.
 * ID từ BE được ưu tiên; giá trị dự phòng chỉ dùng khi response thiếu ID.
 */
export function getApplicationKey(
  application: ExpertApplicationResponse,
  index: number,
): string | number {
  return (
    application.applicationId ??
    `${application.jobPostId}-${application.expertProfileId}-${index}`
  );
}

/**
 * Chỉ giữ các thẻ định dạng văn bản an toàn trước khi render HTML proposal.
 * Mọi attribute đều bị loại bỏ nên event handler, style và URL độc hại
 * không thể đi vào DOM.
 */
export function sanitizeProposalHtml(html: string): string {
  if (!html || typeof DOMParser === "undefined") return "";

  const document = new DOMParser().parseFromString(html, "text/html");
  const elements = Array.from(document.body.querySelectorAll("*"));

  elements.forEach((element) => {
    if (DANGEROUS_PROPOSAL_TAGS.has(element.tagName)) {
      element.remove();
      return;
    }

    if (!ALLOWED_PROPOSAL_TAGS.has(element.tagName)) {
      element.replaceWith(...Array.from(element.childNodes));
      return;
    }

    Array.from(element.attributes).forEach((attribute) => {
      element.removeAttribute(attribute.name);
    });
  });

  return document.body.innerHTML;
}

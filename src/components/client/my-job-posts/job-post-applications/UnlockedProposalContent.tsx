import { useMemo } from "react";

import type { ApplicationProposal } from "./jobPostApplications.types";
import { sanitizeProposalHtml } from "../../../../utils/jobPostApplications.utils";
import TechnologyBadges from "./TechnologyBadges";

type UnlockedProposalContentProps = {
  proposal: ApplicationProposal;
};

/**
 * Hiển thị đầy đủ proposal sau khi client đã mở khóa.
 */
function UnlockedProposalContent({ proposal }: UnlockedProposalContentProps) {
  // Chỉ sanitize lại khi nội dung proposal thay đổi.
  const safeDetailContent = useMemo(
    () => sanitizeProposalHtml(proposal.detailContent ?? ""),
    [proposal.detailContent],
  );

  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs font-semibold text-foreground">
        {proposal.title ?? "Proposal"}
      </p>

      <TechnologyBadges technologies={proposal.technologies} />

      {safeDetailContent && (
        <div
          className="mt-2 text-xs leading-relaxed text-foreground"
          dangerouslySetInnerHTML={{ __html: safeDetailContent }}
        />
      )}
    </div>
  );
}

export default UnlockedProposalContent;

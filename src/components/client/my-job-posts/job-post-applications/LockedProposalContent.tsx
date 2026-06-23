import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { ApplicationProposal } from "./jobPostApplications.types";
import { formatUsd } from "../../../../utils/jobPostApplications.utils";
import TechnologyBadges from "./TechnologyBadges";

type LockedProposalContentProps = {
  proposal: ApplicationProposal;
  onUnlock: () => void;
};

/**
 * Hiển thị preview hạn chế khi proposal chưa được client mở khóa.
 */
function LockedProposalContent({
  proposal,
  onUnlock,
}: LockedProposalContentProps) {
  return (
    <div className="mt-3 space-y-3">
      <div className="rounded-md border border-border p-3">
        <div className="flex items-center gap-2">
          <Lock className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="text-xs font-semibold text-foreground">
            {proposal.title ?? "Proposal"}
          </span>
        </div>

        <div className="mt-2">
          <TechnologyBadges technologies={proposal.technologies} />
        </div>

        {/* Backend không trả detailContent trước khi unlock nên dùng preview giả. */}
        <div className="relative mt-3 h-16 overflow-hidden" aria-hidden="true">
          <p className="select-none text-xs leading-relaxed text-muted-foreground blur-sm">
            The detailed implementation plan, architecture, milestones and
            delivery notes will be available after this proposal is unlocked.
          </p>
        </div>

        <p className="mt-2 text-center text-xs text-muted-foreground">
          Unlock this proposal to view the detailed solution.
        </p>
      </div>

      <Button
        type="button"
        variant="default"
        size="sm"
        className="w-full"
        onClick={onUnlock}
      >
        Unlock Proposal - {formatUsd(proposal.priceToUnlock)}
      </Button>
    </div>
  );
}

export default LockedProposalContent;

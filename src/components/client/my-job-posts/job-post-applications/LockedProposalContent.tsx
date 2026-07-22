import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { ApplicationProposal } from "./jobPostApplications.types";
import { formatVnd } from "../../../../utils/jobPostApplications.utils";
import TechnologyBadges from "./TechnologyBadges";

type LockedProposalContentProps = {
  proposal: ApplicationProposal;
  isReadOnly: boolean;
  onUnlock: () => void;
};

/**
 * Hiển thị preview hạn chế khi proposal chưa được client mở khóa.
 */
function LockedProposalContent({
  proposal,
  isReadOnly,
  onUnlock,
}: LockedProposalContentProps) {
  return (
    <div className="mt-3 space-y-3">
      <div className="rounded-md border border-border p-3">
        <div className="flex items-center gap-2">
          <Lock className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="text-xs font-semibold text-foreground">
            {proposal.title ?? "Đề xuất"}
          </span>
        </div>

        <div className="mt-2">
          <TechnologyBadges technologies={proposal.technologies} />
        </div>

        {/* Backend không trả detailContent trước khi unlock nên dùng preview giả. */}
        <div className="relative mt-3 h-16 overflow-hidden" aria-hidden="true">
          <p className="select-none text-xs leading-relaxed text-muted-foreground blur-sm">
            Kế hoạch triển khai chi tiết, kiến trúc, các cột mốc và ghi chú bàn giao sẽ hiển thị sau khi đề xuất được mở khóa.
          </p>
        </div>

        <p className="mt-2 text-center text-xs text-muted-foreground">
          Mở khóa đề xuất này để xem giải pháp chi tiết.
        </p>
      </div>

      {isReadOnly ? (
        <p className="rounded-md border border-orange-100 bg-orange-50 px-3 py-2 text-center text-xs font-medium text-orange-700">
          Đề xuất này chỉ được xem vì bài đăng không còn tiếp nhận thao tác.
        </p>
      ) : (
        <Button
          type="button"
          variant="default"
          size="sm"
          className="w-full"
          onClick={onUnlock}
        >
          Mở khóa đề xuất - {formatVnd(proposal.priceToUnlock)}
        </Button>
      )}
    </div>
  );
}

export default LockedProposalContent;

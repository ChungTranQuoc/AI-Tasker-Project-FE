import { Bell, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type JobPostProposalRequest = {
  proposalId: number;
  freelancerName: string;
  freelancerTitle?: string;
  message?: string;
};

type MyJobPostProposalRequestsProps = {
  proposals?: JobPostProposalRequest[];
};

// Component hien thi danh sach proposal, cho API proposal truyen du lieu vao sau.
// Neu chua co proposal thi hien thi thong bao chua co proposal.
function MyJobPostProposalRequests({
  proposals = [],
}: MyJobPostProposalRequestsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="icon" className="relative">
          <Bell className="size-4" />
          {proposals.length > 0 && (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-semibold text-white">
              {proposals.length}
            </span>
          )}
          <span className="sr-only">View proposal requests</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-[min(24rem,calc(100vw-2rem))] p-2"
      >
        <DropdownMenuLabel>Proposal requests</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {proposals.length ? (
          <div className="space-y-2">
            {proposals.map((proposal) => (
              <div
                key={proposal.proposalId}
                className="rounded-lg border bg-background p-3"
              >
                <div className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <UserRound className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {proposal.freelancerName}
                    </p>
                    {proposal.freelancerTitle && (
                      <p className="text-xs text-muted-foreground">
                        {proposal.freelancerTitle} đã gửi proposal
                      </p>
                    )}
                    {proposal.message && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {proposal.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Button type="button" size="sm" className="h-8">
                    Chấp nhận
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-8 text-red-600 hover:text-red-700"
                  >
                    Từ chối
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-8"
                  >
                    Xem hồ sơ
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">
            Chưa có proposal.
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default MyJobPostProposalRequests;

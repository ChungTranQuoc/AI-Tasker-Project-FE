import {
  ArrowRight,
  BriefcaseBusiness,
  Clock3,
  Loader2,
  MessageSquareText,
  UserRound,
  WalletCards,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBudget } from "@/lib/myJobPostFormat";
import { normalizeTimelineLabel } from "@/utils/timeline";
import type { ExpertApplicationResponse } from "@/types/application.type";

type ApplicationNotificationPanelProps = {
  applications: ExpertApplicationResponse[];
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
  onReview: () => void;
  totalCount: number;
  unseenCount: number;
};

function ApplicationNotificationPanel({
  applications,
  isError,
  isLoading,
  onRetry,
  onReview,
  totalCount,
  unseenCount,
}: ApplicationNotificationPanelProps) {
  const hasApplications = totalCount > 0;

  return (
    <div className="w-[min(28rem,calc(100vw-2rem))] overflow-hidden rounded-lg border bg-popover shadow-lg">
      <div className="border-b bg-muted/40 px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-foreground">
              Hồ sơ ứng tuyển của chuyên gia
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {unseenCount > 0
                ? `${unseenCount} hồ sơ ứng tuyển mới`
                : hasApplications
                  ? "Tất cả hồ sơ ứng tuyển đã được xem"
                  : "Chưa có hồ sơ ứng tuyển"}
            </p>
          </div>
          <Badge variant={unseenCount > 0 ? "default" : "secondary"}>
            {totalCount}
          </Badge>
        </div>
      </div>

      <div className="max-h-[22rem] overflow-y-auto p-2">
        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            Đang tải hồ sơ ứng tuyển...
          </div>
        ) : null}

        {isError ? (
          <div className="space-y-3 px-4 py-8 text-center">
            <p className="text-sm font-semibold text-foreground">
              Không thể tải hồ sơ ứng tuyển
            </p>
            <p className="text-xs text-muted-foreground">
              Hãy thử lại để làm mới danh sách hồ sơ ứng tuyển của chuyên gia.
            </p>
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              Thử lại
            </Button>
          </div>
        ) : null}

        {!isLoading && !isError && applications.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
            <div className="flex size-10 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <BriefcaseBusiness className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Chưa có hồ sơ ứng tuyển của chuyên gia
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Hồ sơ ứng tuyển mới của chuyên gia sẽ xuất hiện tại đây.
              </p>
            </div>
          </div>
        ) : null}

        {!isLoading && !isError && applications.length > 0 ? (
          <div className="space-y-2">
            {applications.slice(0, 4).map((application) => (
              <div
                key={application.applicationId}
                className="rounded-md border bg-background p-3"
              >
                <div className="flex gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <UserRound className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-foreground">
                      {application.expertName || "Chuyên gia"}
                    </p>
                    {application.shortMessage ? (
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                        <MessageSquareText className="mr-1 inline size-3.5" />
                        {application.shortMessage}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Đã ứng tuyển vào bài đăng này
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-muted-foreground">
                      {typeof application.expectedPrice === "number" ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1">
                          <WalletCards className="size-3" />
                          {formatBudget(application.expectedPrice)}
                        </span>
                      ) : null}
                      {application.estimatedTimeline ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1">
                          <Clock3 className="size-3" />
                          {normalizeTimelineLabel(
                            application.estimatedTimeline,
                          )}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="border-t bg-muted/30 p-3">
        <Button
          type="button"
          className="w-full justify-center rounded-md"
          disabled={!hasApplications}
          onClick={onReview}
        >
          Xem hồ sơ ứng tuyển
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

export default ApplicationNotificationPanel;

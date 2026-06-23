import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import type { ApplicationsTab } from "./jobPostApplications.types";

type ApplicationsFeedbackProps =
  | { status: "loading" }
  | { status: "error"; onRetry: () => void }
  | { status: "empty"; activeTab: ApplicationsTab };

/**
 * Gom các trạng thái không có danh sách (loading/error/empty) vào một component.
 * Component list vì thế chỉ còn nhiệm vụ điều phối dữ liệu.
 */
function ApplicationsFeedback(props: ApplicationsFeedbackProps) {
  if (props.status === "loading") {
    return (
      <div className="flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="space-y-2 rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="size-6 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-2.5 w-40" />
              </div>
            </div>
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-16 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (props.status === "error") {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <p className="text-sm text-destructive">
          Failed to load applications.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={props.onRetry}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="py-10 text-center">
      <p className="text-sm text-muted-foreground">
        {props.activeTab === "unlocked"
          ? "No unlocked proposals yet."
          : "No applications have been submitted to this post yet."}
      </p>
    </div>
  );
}

export default ApplicationsFeedback;

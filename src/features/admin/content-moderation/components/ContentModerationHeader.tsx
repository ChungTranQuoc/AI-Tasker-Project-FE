import { RefreshCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

type ContentModerationHeaderProps = {
  isFetching: boolean;
  onRefresh: () => void;
};

function ContentModerationHeader({
  isFetching,
  onRefresh,
}: ContentModerationHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Content Moderation
        </h1>
        <p className="mt-1 text-muted-foreground">
          Review user-created job posts and AI services, remove content, and
          ban owners when needed.
        </p>
      </div>
      <Button type="button" variant="outline" onClick={onRefresh}>
        <RefreshCcw
          className={isFetching ? "size-4 animate-spin" : "size-4"}
        />
        Refresh
      </Button>
    </div>
  );
}

export default ContentModerationHeader;

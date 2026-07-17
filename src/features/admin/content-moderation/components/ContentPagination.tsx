import { Button } from "@/components/ui/button";
import type { PaginationMeta } from "@/types/pagination.type";

type ContentPaginationProps = {
  currentMeta?: PaginationMeta;
  currentPage: number;
  isFetching: boolean;
  onNext: () => void;
  onPrevious: () => void;
};

function ContentPagination({
  currentMeta,
  currentPage,
  isFetching,
  onNext,
  onPrevious,
}: ContentPaginationProps) {
  return (
    <div className="flex flex-col gap-3 border-t px-6 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <span>
        Page {(currentMeta?.page ?? currentPage) + 1}
        {currentMeta ? ` | ${currentMeta.currentElements} items` : ""}
      </span>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={!currentMeta?.hasPrevious || isFetching}
          onClick={onPrevious}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!currentMeta?.hasNext || isFetching}
          onClick={onNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

export default ContentPagination;

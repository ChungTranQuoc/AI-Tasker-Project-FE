import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type MyJobPostsPaginationProps = {
  currentPage: number;
  itemCount: number;
  pageItemCount: number;
  totalPages: number;
  onNextPage: () => void;
  onPreviousPage: () => void;
};

function MyJobPostsPagination({
  currentPage,
  itemCount,
  pageItemCount,
  totalPages,
  onNextPage,
  onPreviousPage,
}: MyJobPostsPaginationProps) {
  // Component con render phần phân trang ở cuối trang.
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <p className="text-sm text-muted-foreground">
        Đang hiển thị {pageItemCount} trong tổng số {itemCount} bài đăng dự án
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={currentPage === 1}
          onClick={onPreviousPage}
        >
          <ChevronLeft className="size-4" />
          Trước
        </Button>
        <span className="text-sm text-muted-foreground">
          Trang {currentPage} / {totalPages}
        </span>
        <Button
          type="button"
          variant="outline"
          disabled={currentPage === totalPages}
          onClick={onNextPage}
        >
          Tiếp
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

export default MyJobPostsPagination;

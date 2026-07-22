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
          Kiểm duyệt nội dung
        </h1>
        <p className="mt-1 text-muted-foreground">
          Xem xét bài đăng dự án và dịch vụ AI do người dùng tạo, gỡ nội dung và khóa chủ sở hữu khi cần.
        </p>
      </div>
      <Button type="button" variant="outline" onClick={onRefresh}>
        <RefreshCcw
          className={isFetching ? "size-4 animate-spin" : "size-4"}
        />
        Làm mới
      </Button>
    </div>
  );
}

export default ContentModerationHeader;

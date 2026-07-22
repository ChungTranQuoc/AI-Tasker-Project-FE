import { Plus, RefreshCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type {
  TaxonomyTab,
  TaxonomyTarget,
} from "@/features/admin/taxonomy/types/adminTaxonomy.type";

type TaxonomyHeaderProps = {
  isFetching: boolean;
  tab: TaxonomyTab;
  onCreate: (target: TaxonomyTarget) => void;
  onRefresh: () => void;
};

function TaxonomyHeader({
  isFetching,
  tab,
  onCreate,
  onRefresh,
}: TaxonomyHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Danh mục phân loại</h1>
        <p className="mt-1 text-muted-foreground">
          Quản lý danh mục và kỹ năng được dùng trong bài đăng dự án, dịch vụ AI và hồ sơ chuyên gia.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={onRefresh}>
          <RefreshCcw
            className={isFetching ? "size-4 animate-spin" : "size-4"}
          />
          Làm mới
        </Button>
        <Button type="button" onClick={() => onCreate({ type: tab })}>
          <Plus className="size-4" />
          Tạo mới {tab === "CATEGORY" ? "Danh mục" : "Kỹ năng"}
        </Button>
      </div>
    </div>
  );
}

export default TaxonomyHeader;

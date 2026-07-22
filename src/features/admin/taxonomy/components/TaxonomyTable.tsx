import { Edit3, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type {
  TaxonomyRow,
  TaxonomyTab,
  TaxonomyTarget,
} from "@/features/admin/taxonomy/types/adminTaxonomy.type";
import type { Category } from "@/features/taxonomy/types/category.type";
import type { Skill } from "@/features/taxonomy/types/skill.type";

type TaxonomyTableProps = {
  isLoading: boolean;
  rows: TaxonomyRow[];
  tab: TaxonomyTab;
  onDelete: (target: TaxonomyTarget) => void;
  onEdit: (target: TaxonomyTarget) => void;
};

function TaxonomyTable({
  isLoading,
  rows,
  tab,
  onDelete,
  onEdit,
}: TaxonomyTableProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <th className="px-6 py-4">Tên</th>
                <th className="px-6 py-4">Slug</th>
                <th className="px-6 py-4">Mô tả</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Spinner />
                      Đang tải dữ liệu phân loại...
                    </div>
                  </td>
                </tr>
              ) : null}

              {rows.length === 0 && !isLoading ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-16 text-center text-muted-foreground"
                  >
                    Không tìm thấy {tab === "CATEGORY" ? "danh mục" : "kỹ năng"} nào.
                  </td>
                </tr>
              ) : null}

              {rows.map((row) => (
                <tr
                  key={`${tab}-${row.id}`}
                  className="border-t hover:bg-muted/30"
                >
                  <td className="max-w-[260px] break-words px-6 py-5 font-semibold">
                    {row.name}
                  </td>
                  <td className="px-6 py-5">
                    <Badge variant="outline" className="max-w-[240px] truncate">
                      {row.slug || "Không có"}
                    </Badge>
                  </td>
                  <td className="max-w-[420px] px-6 py-5">
                    <p className="line-clamp-2 break-words text-muted-foreground">
                      {row.description || "Không có mô tả"}
                    </p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          onEdit(
                            tab === "CATEGORY"
                              ? {
                                  type: "CATEGORY",
                                  item: row.raw as Category,
                                }
                              : { type: "SKILL", item: row.raw as Skill },
                          )
                        }
                      >
                        <Edit3 className="size-4" />
                        Chỉnh sửa
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() =>
                          onDelete(
                            tab === "CATEGORY"
                              ? {
                                  type: "CATEGORY",
                                  item: row.raw as Category,
                                }
                              : { type: "SKILL", item: row.raw as Skill },
                          )
                        }
                      >
                        <Trash2 className="size-4" />
                        Xóa
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default TaxonomyTable;

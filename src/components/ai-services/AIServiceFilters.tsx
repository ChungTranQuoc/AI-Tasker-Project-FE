import { SlidersHorizontal, Star } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { SpinnerButton } from "@/components/SpinnerButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categoryApi } from "@/services/categoryApi";
import { skillApi } from "@/services/skillApi";
import type { AIServiceFilter } from "@/types/aiService.type";
import type { Category } from "@/types/category";
import type { Skill } from "@/types/skill";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";

type AIServiceFiltersProps = {
  value: AIServiceFilter;
  onChange: (value: AIServiceFilter) => void;
};

function AIServiceFilters({ value, onChange }: AIServiceFiltersProps) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const { data: skills = [], isLoading: isLoadingSkills } = useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: skillApi.getSkills,
  });

  const { data: categories = [], isLoading: isLoadingCategories } = useQuery<
    Category[]
  >({
    queryKey: ["categories"],
    queryFn: categoryApi.getCategories,
  });

  const selectedCategoryValue =
    value.categoryId > 0 ? value.categoryId.toString() : "all";
  const selectedSkillValue = value.skillIds[0]?.toString() ?? "all";
  const visibleRating = hoveredRating || value.minRating;

  return (
    <aside className="w-full space-y-4 lg:sticky lg:top-20 lg:z-20 lg:self-start">
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="border-b p-3">
          <CardTitle className="flex items-center gap-2 text-xs font-extrabold uppercase">
            <SlidersHorizontal className="size-4" />
            Bộ lọc
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4 p-3">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold">Danh mục</span>
            {isLoadingCategories ? (
              <SpinnerButton />
            ) : (
              <Select
                value={selectedCategoryValue}
                onValueChange={(nextValue) =>
                  onChange({
                    ...value,
                    categoryId:
                      nextValue === "all" ? 0 : Number(nextValue),
                  })
                }
              >
                <SelectTrigger className="h-9 w-full bg-background text-sm">
                  <SelectValue placeholder="Chọn danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả danh mục</SelectItem>
                  {categories.map((category) => (
                    <SelectItem
                      key={category.categoryId}
                      value={category.categoryId.toString()}
                    >
                      {category.categoryName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold">Kỹ năng</span>
            {isLoadingSkills ? (
              <SpinnerButton />
            ) : (
              <Select
                value={selectedSkillValue}
                onValueChange={(nextValue) =>
                  onChange({
                    ...value,
                    skillIds:
                      nextValue === "all" ? [] : [Number(nextValue)],
                  })
                }
              >
                <SelectTrigger className="h-9 w-full bg-background text-sm">
                  <SelectValue placeholder="Chọn kỹ năng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả kỹ năng</SelectItem>
                  {skills.map((skill) => (
                    <SelectItem
                      key={skill.skillId}
                      value={skill.skillId.toString()}
                    >
                      {skill.skillName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </label>

          <fieldset className="space-y-1.5">
            <legend className="text-xs font-bold">Đánh giá</legend>
            <div
              className="flex w-fit gap-0.5"
              onMouseLeave={() => setHoveredRating(0)}
            >
              {[1, 2, 3, 4, 5].map((rating) => {
                const isActive = rating <= visibleRating;

                return (
                  <button
                    key={rating}
                    type="button"
                    className="rounded-sm p-0.5 outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                    aria-label={`Từ ${rating} sao`}
                    aria-pressed={value.minRating === rating}
                    onMouseEnter={() => setHoveredRating(rating)}
                    onFocus={() => setHoveredRating(rating)}
                    onBlur={() => setHoveredRating(0)}
                    onClick={() =>
                      onChange({
                        ...value,
                        minRating: value.minRating === rating ? 0 : rating,
                      })
                    }
                  >
                    <Star
                      className={
                        isActive
                          ? "size-5 fill-amber-400 text-amber-400"
                          : "size-5 text-muted-foreground/45"
                      }
                    />
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              {value.minRating > 0
                ? `Từ ${value.minRating} sao trở lên`
                : "Tất cả mức đánh giá"}
            </p>
          </fieldset>

          <div className="space-y-2">
            <span className="text-xs font-bold">Phí (VND)</span>
            <div className="grid grid-cols-2 gap-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-muted-foreground">
                  Từ
                </span>
                <Input
                  inputMode="numeric"
                  value={value.feeFrom > 0 ? formatVndInput(value.feeFrom) : ""}
                  placeholder="Từ"
                  className="h-9 bg-background px-2 text-sm"
                  onChange={(event) =>
                    onChange({
                      ...value,
                      feeFrom: parseVndInput(event.target.value, 0) ?? 0,
                    })
                  }
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-muted-foreground">
                  Đến
                </span>
                <Input
                  inputMode="numeric"
                  value={value.feeTo > 0 ? formatVndInput(value.feeTo) : ""}
                  placeholder="Đến"
                  className="h-9 bg-background px-2 text-sm"
                  onChange={(event) =>
                    onChange({
                      ...value,
                      feeTo: parseVndInput(event.target.value, 0) ?? 0,
                    })
                  }
                />
              </label>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="h-9 w-full rounded-md text-sm font-bold"
            onClick={() => {
              onChange({
                categoryId: 0,
                skillIds: [],
                feeFrom: 0,
                feeTo: 0,
                minRating: 0,
              });
            }}
          >
            Xóa bộ lọc
          </Button>
        </CardContent>
      </Card>
    </aside>
  );
}

export default AIServiceFilters;

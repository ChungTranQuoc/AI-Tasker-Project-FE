import { SlidersHorizontal } from "lucide-react";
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

  return (
    <aside className="w-full space-y-4 lg:sticky lg:top-20 lg:z-20 lg:self-start">
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="border-b p-4">
          <CardTitle className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
            <SlidersHorizontal className="size-4" />
            Filters
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 p-4">
          <label className="block space-y-2.5">
            <span className="text-sm font-bold">Category</span>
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
                <SelectTrigger className="h-10 w-full bg-background">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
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

          <label className="block space-y-2.5">
            <span className="text-sm font-bold">Skill</span>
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
                <SelectTrigger className="h-10 w-full bg-background">
                  <SelectValue placeholder="Select skill" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All skills</SelectItem>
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

          <div className="space-y-3">
            <span className="text-sm font-bold">Fee (VND)</span>
            <div className="grid gap-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground">
                  From
                </span>
                <Input
                  inputMode="numeric"
                  value={value.feeFrom > 0 ? formatVndInput(value.feeFrom) : ""}
                  placeholder="From"
                  className="h-10 bg-background"
                  onChange={(event) =>
                    onChange({
                      ...value,
                      feeFrom: parseVndInput(event.target.value, 0) ?? 0,
                    })
                  }
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground">
                  To
                </span>
                <Input
                  inputMode="numeric"
                  value={value.feeTo > 0 ? formatVndInput(value.feeTo) : ""}
                  placeholder="To"
                  className="h-10 bg-background"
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
            className="w-full rounded-md font-bold"
            onClick={() => {
              onChange({
                categoryId: 0,
                skillIds: [],
                feeFrom: 0,
                feeTo: 0,
              });
            }}
          >
            Clear Filters
          </Button>
        </CardContent>
      </Card>
    </aside>
  );
}

export default AIServiceFilters;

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
import { skillApi } from "@/services/skillApi";
import type { JobPostFilter } from "@/types/jobpost.type";
import type { Skill } from "@/types/skill";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";

type JobPostFiltersProps = {
  value: JobPostFilter;
  onChange: (value: JobPostFilter) => void;
};

function JobPostFilters({ value, onChange }: JobPostFiltersProps) {
  const { data: skills = [], isLoading } = useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: skillApi.getSkills,
  });

  const selectedSkillValue = value.skillIds[0]?.toString() ?? "all";

  return (
    <aside className="w-full space-y-4 lg:sticky lg:top-20 lg:z-20 lg:self-start">
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="border-b p-4">
          <CardTitle className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
            <SlidersHorizontal className="size-4" />
            Bộ lọc
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 p-4">
          <label className="block space-y-2.5">
            <span className="text-sm font-bold">Kỹ năng</span>
            {isLoading ? (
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

          <div className="space-y-3">
            <span className="text-sm font-bold">Ngân sách (VND)</span>
            <div className="grid gap-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground">
                  Từ
                </span>
                <Input
                  inputMode="numeric"
                  value={
                    value.budgetFrom > 0
                      ? formatVndInput(value.budgetFrom)
                      : ""
                  }
                  placeholder="Từ"
                  className="h-10 bg-background"
                  onChange={(event) =>
                    onChange({
                      ...value,
                      budgetFrom:
                        parseVndInput(event.target.value, 0) ?? 0,
                    })
                  }
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground">
                  Đến
                </span>
                <Input
                  inputMode="numeric"
                  value={
                    value.budgetTo > 0 ? formatVndInput(value.budgetTo) : ""
                  }
                  placeholder="Đến"
                  className="h-10 bg-background"
                  onChange={(event) =>
                    onChange({
                      ...value,
                      budgetTo: parseVndInput(event.target.value, 0) ?? 0,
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
                skillIds: [],
                budgetFrom: 0,
                budgetTo: 0,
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

export default JobPostFilters;

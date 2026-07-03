import { useQuery } from "@tanstack/react-query";

import { SpinnerButton } from "@/components/SpinnerButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { categoryApi } from "@/services/categoryApi";
import { skillApi } from "@/services/skillApi";
import type { AIServiceFilter } from "@/types/aiService.type";
import type { Category } from "@/types/category";
import type { Skill } from "@/types/skill";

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

  const toggleCategory = (categoryId: number) => {
    onChange({
      ...value,
      categoryId: value.categoryId === categoryId ? 0 : categoryId,
    });
  };

  const toggleSkill = (skillId: number) => {
    const selected = value.skillIds.includes(skillId);

    onChange({
      ...value,
      skillIds: selected
        ? value.skillIds.filter((id) => id !== skillId)
        : [...value.skillIds, skillId],
    });
  };

  const setFee = (key: "feeFrom" | "feeTo", rawValue: string) => {
    onChange({
      ...value,
      [key]: rawValue === "" ? 0 : Number(rawValue),
    });
  };

  return (
    <aside className="w-full space-y-4 lg:sticky lg:top-24 lg:self-start">
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="border-b p-4">
          <CardTitle className="text-sm font-extrabold uppercase tracking-wide">
            Filters
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 p-4">
          <section className="space-y-3">
            <h2 className="text-sm font-bold">Categories</h2>

            {isLoadingCategories && <SpinnerButton />}

            <div className="space-y-3">
              {categories.map((category) => (
                <div
                  key={category.categoryId}
                  className="flex items-center gap-3"
                >
                  <Checkbox
                    id={`ai-category-${category.categoryId}`}
                    checked={value.categoryId === category.categoryId}
                    onCheckedChange={() => toggleCategory(category.categoryId)}
                  />

                  <Label
                    htmlFor={`ai-category-${category.categoryId}`}
                    className="cursor-pointer text-sm font-normal"
                  >
                    {category.categoryName}
                  </Label>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <h2 className="text-sm font-bold">Skills</h2>

            {isLoadingSkills && <SpinnerButton />}

            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.skillId} className="flex items-center gap-3">
                  <Checkbox
                    id={`ai-skill-${skill.skillId}`}
                    checked={value.skillIds.includes(skill.skillId)}
                    onCheckedChange={() => toggleSkill(skill.skillId)}
                  />

                  <Label
                    htmlFor={`ai-skill-${skill.skillId}`}
                    className="cursor-pointer text-sm font-normal"
                  >
                    {skill.skillName}
                  </Label>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <h2 className="text-sm font-bold">Fee Range (VND)</h2>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <Input
                type="number"
                min={0}
                placeholder="Min"
                value={value.feeFrom || ""}
                onChange={(event) => setFee("feeFrom", event.target.value)}
              />

              <span className="text-sm text-muted-foreground">-</span>

              <Input
                type="number"
                min={0}
                placeholder="Max"
                value={value.feeTo || ""}
                onChange={(event) => setFee("feeTo", event.target.value)}
              />
            </div>
          </section>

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

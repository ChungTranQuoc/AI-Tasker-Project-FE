import { skillApi } from "@/services/skillApi";
import type { JobPostFilter } from "@/types/jobpost.type";
import type { Skill } from "@/types/skill";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { SpinnerButton } from "../SpinnerButton";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

// Định nghĩa kiểu thuộc tính có thể truyền.
type JobPostFiltersProps = {
  value: JobPostFilter; // trạng thái filter <=> dữ liệu hiện tại
  onChange: (value: JobPostFilter) => void; // hàm cập nhật filter <=> hàm đổi dữ liệu
};

function JobPostFilters({ value, onChange }: JobPostFiltersProps) {
  const { data: Skills = [], isLoading } = useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: skillApi.getSkills,
  });

  //======Hàm này chạy khi người dùng click vào checkbox skill.====
  const toggleSkill = (SkillId: number) => {
    const selected = value.skillIds.includes(SkillId); // Kiểm tra đã chọn hay chưa.

    // Component cha truyền hàm xử lý xuống component con.
    // Component con chạy xong thì gọi lại hàm của component cha.
    onChange({
      ...value,
      skillIds: selected
        ? value.skillIds.filter((id) => id !== SkillId)
        : [...value.skillIds, SkillId],
    });
  };

  //=====Hàm này dùng để cập nhật min hoặc max budget.========
  // key chỉ nhận một trong hai giá trị.
  const setBudget = (key: "budgetFrom" | "budgetTo", rawValue: string) => {
    onChange({

    // Sao chép toàn bộ object value cũ.
    // Sau đó sửa đúng field có tên bằng biến key
      ...value,
      // [key] là tên thuộc tính động, lấy giá trị của biến key làm tên field.
      // Ví dụ key = "budgetFrom" thì chỉ field budgetFrom được cập nhật.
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
            <h2 className="text-sm font-bold">Skills</h2>

            {isLoading && <SpinnerButton />}

            <div className="space-y-3">
              {Skills.map((skill) => (
                <div key={skill.skillId} className="flex items-center gap-3">
                  <Checkbox
                    id={`skill-${skill.skillId}`}
                    checked={value.skillIds.includes(skill.skillId)}
                    onCheckedChange={() => toggleSkill(skill.skillId)}
                  />

                  <Label
                    htmlFor={`skill-${skill.skillId}`} //Nghĩa là click vào chữ label cũng giống như click checkbox.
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
            <h2 className="text-sm font-bold">Budget Range (VND)</h2>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <Input
                type="number"
                min={0}
                placeholder="Min"
                value={value.budgetFrom || ""}
                onChange={(e) => setBudget("budgetFrom", e.target.value)}
              />

              <span className="text-sm text-muted-foreground">-</span>

              <Input
                type="number"
                min={0}
                placeholder="Max"
                value={value.budgetTo || ""}
                onChange={(e) => setBudget("budgetTo", e.target.value)}
              />
            </div>
          </section>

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
            Clear Filters
          </Button>
        </CardContent>
      </Card>
    </aside>
  );
}

export default JobPostFilters;

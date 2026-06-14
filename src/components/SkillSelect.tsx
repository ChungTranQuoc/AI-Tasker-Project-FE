import { Check, ChevronsUpDown, X } from "lucide-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { useQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";
import { skillApi } from "@/services/skillApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { Skill } from "@/types/skill";

//định nghĩa comonent nhận props gì
type SkillSelectProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>; // control này phải thuộc form có kiểu dữ liệu như này
  name: Path<TFormValues>; // tên field
};

function SkillSelect<TFormValues extends FieldValues>({
  control,
  name,
}: SkillSelectProps<TFormValues>) {
  // Lấy data ra, nhưng đổi tên data thành skills.
  // Nếu data chưa có thì mặc định skills = [].
  // Lấy thêm isLoading.
  //useQuery không chặn code chạy xuống dưới
  const { data: skills = [], isLoading } = useQuery<Skill[]>({
    //và useQuery trả về mảng skill[]
    queryKey: ["skills"], // tên cache để lưu data vào cache
    queryFn: skillApi.getSkills, //call API
  });

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selectedIds: number[] = Array.isArray(field.value)
          ? field.value
          : []; // lấy giá trị của selectedSkillIds

        // Lọc trong danh sách skills,
        // chỉ lấy những skill nào có skillId nằm trong selectedIds.
        const selectedSkills = skills.filter((skill) =>
          selectedIds.includes(skill.skillId),
        );

        //chọn hoặc bỏ chọn skill
        const toggleSkill = (skillId: number) => {
          if (selectedIds.includes(skillId)) {
            field.onChange(selectedIds.filter((id) => id !== skillId));
          } else {
            field.onChange([...selectedIds, skillId]); //nghĩa là lấy toàn bộ phần tử cũ.
          }
        };

        //hàm này dùng khí icon x bên badge
        const removeSkill = (skillId: number) => {
          field.onChange(selectedIds.filter((id) => id !== skillId));
        };

        return (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-950">
              Required skills
            </label>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="
                    min-h-11 w-full justify-between rounded-md bg-white px-3
                    text-left font-normal
                  "
                  disabled={isLoading}
                >
                  <div className="flex flex-wrap gap-2">
                    {selectedSkills.length > 0 ? (
                      selectedSkills.map((skill) => (
                        <Badge
                          key={skill.skillId} //render list trong React, mỗi item cần có key
                          variant="secondary"
                          className="gap-1"
                          onClick={(e) => {
                            e.preventDefault(); //Ngăn hành vi mặc định của button/form
                            e.stopPropagation(); //Ngăn sự kiện click lan ra ngoài.
                            removeSkill(skill.skillId); //hàm xóa skill khỏi selectedSkillIds
                          }}
                        >
                          {skill.skillName}
                          <X className="size-3" />
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground">
                        {isLoading ? "Loading skills..." : "Select skills..."}
                      </span>
                    )}
                  </div>

                  <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              {/*  //nghĩa là chiều rộng dropdown bằng chiều rộng button trigger. */}
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                {/* Command của shadcn dùng để làm list có search. */}
                <Command>
                  <CommandInput placeholder="Search skills..." />

                  <CommandList>
                    <CommandEmpty>No skill found.</CommandEmpty>

                    <CommandGroup>
                      {skills.map((skill) => {
                        const checked = selectedIds.includes(skill.skillId);

                        return (
                          <CommandItem
                            key={skill.skillId}
                            value={skill.skillName}
                            onSelect={() => toggleSkill(skill.skillId)}
                          >
                            <Check
                              // là hàm gộp className. của shadcn
                              className={cn(
                                "mr-2 size-4",
                                checked ? "opacity-100" : "opacity-0",
                              )}
                            />
                            <div>
                              <p className="font-medium">{skill.skillName}</p>
                              {skill.description && (
                                <p className="text-xs text-muted-foreground">
                                  {skill.description}
                                </p>
                              )}
                            </div>
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            {fieldState.error && (
              <p className="text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}

export default SkillSelect;

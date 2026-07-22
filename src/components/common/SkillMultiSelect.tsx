import { useQuery } from "@tanstack/react-query";
import { Check, ChevronsUpDown, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { skillApi } from "@/services/skillApi";
import type { Skill } from "@/types/skill";

// Props của component chọn nhiều skill.
type SkillMultiSelectProps = {
  value?: number[];
  onValueChange: (skillIds: number[]) => void;
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  error?: string;
  triggerClassName?: string;
};

function SkillMultiSelect({
  value = [],
  onValueChange,
  label = "Kỹ năng bắt buộc (chọn một hoặc nhiều)",
  placeholder = "Chọn một hoặc nhiều kỹ năng...",
  searchPlaceholder = "Tìm kiếm kỹ năng...",
  emptyMessage = "Không tìm thấy kỹ năng.",
  disabled = false,
  error,
  triggerClassName,
}: SkillMultiSelectProps) {
  // Danh sách option sau khi tải được đặt tên là skills.
  const {
    data: skills = [],
    isError,
    isLoading,
    refetch,
  } = useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: skillApi.getSkills,
  });

  const selectedIds = Array.isArray(value) ? value : [];
  const selectedSkills = skills.filter((skill) =>
    selectedIds.includes(skill.skillId),
  );

  const toggleSkill = (skillId: number) => {
    if (selectedIds.includes(skillId)) {
      onValueChange(selectedIds.filter((id) => id !== skillId));
      return;
    }

    onValueChange([...selectedIds, skillId]);
  };

  const removeSkill = (skillId: number) => {
    onValueChange(selectedIds.filter((id) => id !== skillId));
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-semibold text-foreground">{label}</label>
      )}

      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className={cn(
              "h-auto min-h-11 w-full items-start justify-between rounded-md bg-card px-3 py-2 text-left font-normal",
              triggerClassName,
            )}
            disabled={disabled || isLoading || isError}
          >
            <div className="flex max-h-32 min-w-0 flex-1 flex-wrap gap-2 overflow-y-auto pr-1">
              {selectedSkills.length > 0 ? (
                selectedSkills.map((skill) => (
                  <Badge
                    key={skill.skillId}
                    variant="secondary"
                    className="max-w-full shrink-0 gap-1"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      removeSkill(skill.skillId);
                    }}
                  >
                    <span className="max-w-40 truncate leading-5">{skill.skillName}</span>
                    <X className="size-3 shrink-0" />
                  </Badge>
                ))
              ) : (
                <span className="text-muted-foreground">
                  {isLoading
                    ? "Đang tải kỹ năng..."
                    : isError
                      ? "Không thể tải kỹ năng"
                      : placeholder}
                </span>
              )}
            </div>

            <ChevronsUpDown className="ml-2 mt-1 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />

            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>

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

      {isError ? (
        <p className="text-sm text-destructive">
          Không thể tải kỹ năng từ cơ sở dữ liệu.{" "}
          <button
            type="button"
            className="font-semibold underline underline-offset-4"
            onClick={() => void refetch()}
          >
            Thử lại
          </button>
        </p>
      ) : null}

      {!error && !isError && selectedSkills.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {selectedSkills.length} kỹ năng
          {selectedSkills.length > 1 ? "" : ""} đã chọn. Bạn có thể chọn nhiều kỹ năng.
        </p>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export default SkillMultiSelect;


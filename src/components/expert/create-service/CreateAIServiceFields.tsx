import { Check, ChevronsUpDown, X } from "lucide-react";
import { Controller, type Control } from "react-hook-form";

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
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types/skill";
import type { CreateAIServiceFormValues } from "@/validation/createAIService";

type CreateAIServiceFieldsProps = {
  control: Control<CreateAIServiceFormValues>;
  isSkillError: boolean;
  isLoadingSkills: boolean;
  skills: Skill[];
};

function CreateAIServiceFields({
  control,
  isSkillError,
  isLoadingSkills,
  skills,
}: CreateAIServiceFieldsProps) {
  return (
    <div className="space-y-9">
      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">
          Basic Information
        </h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-zinc-950">
            Service Name
          </label>

          <Controller
            name="serviceName"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Ex: Fine-tuned LLM for Financial Analysis"
                  className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>

        <div className="mt-6 space-y-2">
          <label className="text-base font-semibold text-zinc-950">
            Category ID
          </label>

          <Controller
            name="selectedCategoryId"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  name={field.name}
                  ref={field.ref}
                  type="number"
                  min={0}
                  value={field.value || ""}
                  onBlur={field.onBlur}
                  onChange={(event) =>
                    field.onChange(
                      event.target.value === ""
                        ? 0
                        : Number(event.target.value),
                    )
                  }
                  aria-invalid={fieldState.invalid}
                  placeholder="chua bt ghi j"
                  className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">
          Service Description
        </h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-zinc-950">
            Service Description
          </label>

          <Controller
            name="serviceDescription"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Textarea
                  {...field}
                  rows={6}
                  aria-invalid={fieldState.invalid}
                  placeholder="Describe your service, technical approach, expected outcomes, and what clients will receive..."
                  className="resize-none border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">Media</h2>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-base font-semibold text-zinc-950">
              Service Image
            </label>

            <Controller
              name="serviceImage"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Image URL"
                    className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                  />

                  {fieldState.error && (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          <div className="space-y-2">
            <label className="text-base font-semibold text-zinc-950">
              Video Demo
            </label>

            <Controller
              name="videoDemo"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Video demo URL"
                    className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                  />

                  {fieldState.error && (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">Skills</h2>

        <Controller
          name="selectedSkillIds"
          control={control}
          render={({ field, fieldState }) => {
            const selectedIds: number[] = field.value ?? [];
            const selectedSkills = skills.filter((skill) =>
              selectedIds.includes(skill.skillId),
            );

            const toggleSkill = (skillId: number) => {
              if (selectedIds.includes(skillId)) {
                field.onChange(selectedIds.filter((id) => id !== skillId));
              } else {
                field.onChange([...selectedIds, skillId]);
              }
            };

            const removeSkill = (skillId: number) => {
              field.onChange(selectedIds.filter((id) => id !== skillId));
            };

            return (
              <>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isLoadingSkills}
                      className="
                        min-h-14 w-full justify-between rounded-md bg-white px-4
                        text-left text-base font-normal
                      "
                    >
                      <div className="flex flex-wrap gap-2">
                        {selectedSkills.length > 0 ? (
                          selectedSkills.map((skill) => (
                            <Badge
                              key={skill.skillId}
                              variant="secondary"
                              className="gap-1"
                              onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                removeSkill(skill.skillId);
                              }}
                            >
                              {skill.skillName}
                              <X className="size-3" />
                            </Badge>
                          ))
                        ) : (
                          <span className="text-muted-foreground">
                            {isLoadingSkills
                              ? "Loading skills..."
                              : "Select skills..."}
                          </span>
                        )}
                      </div>

                      <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                    <Command>
                      <CommandInput placeholder="Search skills..." />

                      <CommandList>
                        <CommandEmpty>No skill found.</CommandEmpty>

                        <CommandGroup>
                          {skills.map((skill) => {
                            const checked = selectedIds.includes(
                              skill.skillId,
                            );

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
                                  <p className="font-medium">
                                    {skill.skillName}
                                  </p>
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

                {isSkillError && (
                  <p className="mt-2 text-sm text-destructive">
                    Cannot load skills. Please check the /skill API.
                  </p>
                )}

                {fieldState.error && (
                  <p className="mt-2 text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            );
          }}
        />
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">Pricing</h2>

        <div className="space-y-2">
          
          <label className="text-base font-semibold text-zinc-950">
            Service Fee
          </label>

          <Controller
            name="serviceFee"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  name={field.name}
                  ref={field.ref}
                  type="number"
                  min={0}
                  value={field.value || ""}
                  onBlur={field.onBlur}
                  onChange={(event) =>
                    field.onChange(
                      event.target.value === ""
                        ? 0
                        : Number(event.target.value),
                    )
                  }
                  aria-invalid={fieldState.invalid}
                  placeholder="e.g. 499"
                  className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>

      <p className="text-xs leading-5 text-muted-foreground">
        A clear service name, detailed description, relevant skills, and
        realistic fee help clients understand your AI service faster.
      </p>
    </div>
  );
}

export default CreateAIServiceFields;

import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import SkillMultiSelect from "@/components/common/SkillMultiSelect";

type SkillSelectProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  name: Path<TFormValues>;
};

function SkillSelect<TFormValues extends FieldValues>({
  control,
  name,
}: SkillSelectProps<TFormValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <SkillMultiSelect
          value={Array.isArray(field.value) ? field.value : []}
          onValueChange={field.onChange}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

export default SkillSelect;

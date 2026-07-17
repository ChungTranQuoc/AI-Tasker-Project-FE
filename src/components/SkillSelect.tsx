import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import SkillMultiSelect from "@/components/common/SkillMultiSelect";

type SkillSelectProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  label?: string;
  name: Path<TFormValues>;
  placeholder?: string;
  triggerClassName?: string;
};

function SkillSelect<TFormValues extends FieldValues>({
  control,
  label,
  name,
  placeholder,
  triggerClassName,
}: SkillSelectProps<TFormValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <SkillMultiSelect
          value={Array.isArray(field.value) ? field.value : []}
          onValueChange={field.onChange}
          label={label}
          placeholder={placeholder}
          error={fieldState.error?.message}
          triggerClassName={triggerClassName}
        />
      )}
    />
  );
}

export default SkillSelect;

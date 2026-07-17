import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import CategoryCombobox from "@/components/common/CategoryCombobox";

type CategorySelectProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  label?: string;
  name: Path<TFormValues>;
  placeholder?: string;
  triggerClassName?: string;
};

function CategorySelect<TFormValues extends FieldValues>({
  control,
  label,
  name,
  placeholder,
  triggerClassName,
}: CategorySelectProps<TFormValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <CategoryCombobox
          value={typeof field.value === "number" ? field.value : 0}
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

export default CategorySelect;

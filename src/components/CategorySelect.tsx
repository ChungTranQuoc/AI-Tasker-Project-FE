import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import CategoryCombobox from "@/components/common/CategoryCombobox";

type CategorySelectProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  name: Path<TFormValues>;
};

function CategorySelect<TFormValues extends FieldValues>({
  control,
  name,
}: CategorySelectProps<TFormValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <CategoryCombobox
          value={typeof field.value === "number" ? field.value : 0}
          onValueChange={field.onChange}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

export default CategorySelect;

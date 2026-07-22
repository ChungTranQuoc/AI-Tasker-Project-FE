import { Controller, type UseFormReturn } from "react-hook-form";

import TimelineInput from "@/components/common/TimelineInput";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import type { InvitationFormValues } from "@/validation/invitation";

type InvitationDetailsFieldsProps = {
  form: UseFormReturn<InvitationFormValues>;
  disabled: boolean;
};

/**
 * Các trường client được phép kiểm tra và chỉnh sửa trước khi gửi lời mời.
 */
function InvitationDetailsFields({
  form,
  disabled,
}: InvitationDetailsFieldsProps) {
  return (
    <div className="space-y-5">
      <Controller
        name="projectTitle"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-2">
            <label className="text-sm font-medium">Tiêu đề dự án</label>
            <Input
              {...field}
              disabled={disabled}
              aria-invalid={fieldState.invalid}
              className="h-11"
            />
            {fieldState.error && (
              <p className="text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      <Controller
        name="finalRequirement"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Yêu cầu cuối cùng
            </label>
            <Textarea
              {...field}
              disabled={disabled}
              rows={4}
              aria-invalid={fieldState.invalid}
              className="resize-y"
            />
            {fieldState.error && (
              <p className="text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Controller
          name="expectedOutput"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Kết quả mong đợi
              </label>
              <Textarea
                {...field}
                disabled={disabled}
                rows={4}
                aria-invalid={fieldState.invalid}
                className="resize-y"
              />
              {fieldState.error && (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />

        <Controller
          name="acceptanceCriteria"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Tiêu chí nghiệm thu
              </label>
              <Textarea
                {...field}
                disabled={disabled}
                rows={4}
                aria-invalid={fieldState.invalid}
                className="resize-y"
              />
              {fieldState.error && (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Controller
          name="finalOfferedPrice"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Giá đề nghị cuối cùng (VND)
              </label>
              <Input
                name={field.name}
                ref={field.ref}
                inputMode="numeric"
                disabled={disabled}
                value={formatVndInput(field.value)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                onChange={(event) =>
                  field.onChange(parseVndInput(event.target.value))
                }
                className="h-11"
              />
              {fieldState.error && (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />

        <Controller
          name="finalTimelineValue"
          control={form.control}
          render={({ field: valueField, fieldState: valueState }) => (
            <Controller
              name="finalTimelineUnit"
              control={form.control}
              render={({ field: unitField, fieldState: unitState }) => (
                <TimelineInput
                  value={valueField.value}
                  unit={unitField.value}
                  disabled={disabled}
                  onValueChange={valueField.onChange}
                  onUnitChange={unitField.onChange}
                  valueError={valueState.error?.message}
                  unitError={unitState.error?.message}
                />
              )}
            />
          )}
        />
      </div>
    </div>
  );
}

export default InvitationDetailsFields;

import { Controller, type UseFormReturn } from "react-hook-form";
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { CheckCircle2, FileText, Send, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import TimelineInput from "@/components/common/TimelineInput";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import type { ApplicationFormValues, ProposalFormValues } from "@/validation/jobApplication";

type ApplicationFormProps = {
  form: UseFormReturn<ApplicationFormValues>;
  proposal: ProposalFormValues | null;
  isSubmitting: boolean;

  onSubmit: (values: ApplicationFormValues) => void;
  onCreateProposal: () => void;
  onRemoveProposal: () => void;
  onCancel: () => void;
};

function ApplicationForm({
  form,
  proposal,
  isSubmitting,
  onSubmit,
  onCreateProposal,
  onRemoveProposal,
  onCancel,
}: ApplicationFormProps) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="p-6">
      <DialogHeader className="mb-6">
        <DialogTitle className="text-xl">Ứng tuyển dự án</DialogTitle>

        <DialogDescription>
          Điền thông tin ứng tuyển để thu hút sự chú ý của khách hàng.
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          name="expectedPrice"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <label className="text-sm font-medium">Mức giá mong muốn (VND)</label>

              <Input
                name={field.name}
                ref={field.ref}
                inputMode="numeric"
                value={formatVndInput(field.value)}
                onBlur={field.onBlur}
                onChange={(event) =>
                  field.onChange(parseVndInput(event.target.value))
                }
                aria-invalid={fieldState.invalid}
                placeholder="Ví dụ: 500.000"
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
          name="estimatedTimelineValue"
          control={form.control}
          render={({ field: valueField, fieldState: valueState }) => (
            <Controller
              name="estimatedTimelineUnit"
              control={form.control}
              render={({ field: unitField, fieldState: unitState }) => (
                <TimelineInput
                  value={valueField.value}
                  unit={unitField.value}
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

      <Controller
        name="shortMessage"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="mt-5 space-y-2">
            <label className="text-sm font-medium">Tin nhắn gửi khách hàng</label>

            <Textarea
              {...field}
              value={field.value ?? ""}
              rows={5}
              aria-invalid={fieldState.invalid}
              placeholder="Giải thích ngắn gọn vì sao bạn phù hợp với dự án này..."
              className="resize-none"
            />

            {fieldState.error && (
              <p className="text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      {proposal ? (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <CheckCircle2 className="mt-0.5 size-5 text-emerald-600" />

              <div>
                <p className="font-semibold text-emerald-950">
                  Đã đính kèm đề xuất
                </p>

                <p className="mt-1 text-sm text-emerald-800">
                  {proposal.title}
                </p>

                <p className="mt-1 text-xs text-emerald-700">
                  {proposal.technologies.join(", ") || "Không có công nghệ"}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onRemoveProposal}
            >
              <Trash2 className="size-4" />
              <span className="sr-only">Gỡ đề xuất</span>
            </Button>
          </div>

          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={onCreateProposal}
          >
            Chỉnh sửa đề xuất
          </Button>
        </div>
      ) : (
        <div className="mt-5">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={onCreateProposal}
          >
            <FileText className="size-4" />
            Tạo đề xuất
          </Button>
        </div>
      )}

      <div className="mt-6 flex justify-end gap-3 border-t pt-5">
        <Button
          type="button"
          variant="ghost"
          disabled={isSubmitting}
          onClick={onCancel}
        >
          Hủy
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          <Send className="size-4" />

          {isSubmitting ? "Đang gửi..." : "Gửi hồ sơ ứng tuyển"}
        </Button>
      </div>
    </form>
  );
}

export default ApplicationForm;

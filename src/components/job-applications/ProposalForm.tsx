import { Controller, useForm, useWatch } from "react-hook-form";
import TechnologyTagInput from "./TechnologyTagInput";
import { Input } from "../ui/input";
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { ArrowLeft, Send } from "lucide-react";
import { defaultProposalValues, proposalSchema, type ProposalFormValues } from "@/validation/jobApplication";
import { zodResolver } from "@hookform/resolvers/zod";
import ProposalPreview from "./ProposalPreview";
import ProposalTiptapEditor from "./ProposalTiptapEditor";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";

type ProposalFormProps = {
  initialValues?: ProposalFormValues;

  // Chỉ gọi khi proposal đã validate thành công.
  onSubmitProposal: (values: ProposalFormValues) => void;

  // Lưu bản nháp hiện tại rồi quay về Application Form.
  onBack: (draft: ProposalFormValues) => void;

  // Đóng toàn bộ dialog.
  onCancel: () => void;
};

function ProposalForm({
  initialValues,
  onSubmitProposal,
  onBack,
  onCancel,
}: ProposalFormProps) {
  const form = useForm<ProposalFormValues>({
    resolver: zodResolver(proposalSchema),
    mode: "onBlur",
    defaultValues: initialValues ?? defaultProposalValues,
  });

  // useWatch chỉ re-render preview khi giá trị form thay đổi.
  const watchedValues = useWatch({
    control: form.control,
  });
  const previewValues: ProposalFormValues = {
    title: watchedValues.title ?? "",
    technologies: watchedValues.technologies ?? [],
    detailContent: watchedValues.detailContent ?? "",
    priceToUnlock: watchedValues.priceToUnlock ?? 0,
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmitProposal)} className="p-6">
      <DialogHeader className="mb-6">
        <div className="mb-2">
          <Button
            type="button"
            variant="ghost"
            className="px-0"
            onClick={() => onBack(form.getValues())}
          >
            <ArrowLeft className="size-4" />
            Quay lại hồ sơ ứng tuyển
          </Button>
        </div>

        <DialogTitle className="text-2xl">
          Đề xuất dự án chi tiết
        </DialogTitle>

        <DialogDescription>
          Trình bày giải pháp kỹ thuật và quy trình thực hiện cho khách hàng.
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-5">
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <label className="text-sm font-medium">Tiêu đề đề xuất</label>

                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Ví dụ: Giải pháp chatbot AI"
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
            name="technologies"
            control={form.control}
            render={({ field, fieldState }) => (
              <TechnologyTagInput
                value={field.value ?? []}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="detailContent"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <label className="text-sm font-medium">Giải pháp chi tiết</label>

                <ProposalTiptapEditor
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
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
            name="priceToUnlock"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Giá mở khóa đề xuất (VND)
                </label>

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
                  placeholder="0"
                  className="h-11"
                />

                <p className="text-xs text-muted-foreground">
                  Khách hàng thanh toán số tiền này để xem đề xuất chi tiết.
                </p>

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />
        </div>

        <ProposalPreview proposal={previewValues} />
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t pt-5">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Hủy
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => onBack(form.getValues())}
        >
          Quay lại hồ sơ ứng tuyển
        </Button>

        <Button type="submit">
          <Send className="size-4" />
          Gửi đề xuất
        </Button>
      </div>
    </form>
  );
}

export default ProposalForm;

import { zodResolver } from "@hookform/resolvers/zod";
import { Bot } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import SkillSelect from "@/components/SkillSelect";
import TimelineInput from "@/components/common/TimelineInput";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buildCreateJobPostAiDraftPayload } from "@/features/job-post/utils/buildCreateJobPostAiDraftPayload";
import { ROUTES } from "@/models/routePath";
import { jobPostApi } from "@/services/jobPostApi";
import { getApiErrorMessage } from "@/utils/apiErrorMessage";
import { buildCreateJobPostPayload } from "@/utils/jobPostForm.utils";
import { parseTimeline } from "@/utils/timeline";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import {
  JOB_POST_TITLE_MIN_LENGTH,
  createJobPostAiDraftSchema,
  createJobPostSchema,
  type CreateJobPostFormValues,
} from "@/validation/createJobPost";

type JobPostAiDraftResult = {
  isValid?: boolean | null;
  rejectionReason?: string | null;
  title?: string | null;
  requirementDescription?: string | null;
  businessGoal?: string | null;
  mainFeatures?: string | null;
  budgets?: number | null;
  timeLine?: string | null;
  timeline?: string | null;
  finalTimeline?: string | null;
  skills?: Array<{ skillId: number }>;
  selectedSkillIds?: number[];
};

function getAiDraftResult(response: unknown): JobPostAiDraftResult {
  if (response && typeof response === "object" && "result" in response) {
    return (response as { result: JobPostAiDraftResult }).result;
  }

  return response as JobPostAiDraftResult;
}

function getAiDraftTimeline(result: JobPostAiDraftResult) {
  return result.timeLine ?? result.timeline ?? result.finalTimeline;
}

function CreateJobPost() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [hasUsedAiAssistant, setHasUsedAiAssistant] = useState(false);
  const [searchParams] = useSearchParams(); // Dùng để lấy parameter trên URL.

  const mode = searchParams.get("mode") ?? "manual";
  const isAiMode = mode === "ai"; // Đúng khi đang ở chế độ AI.
  const isAiDraftStep = isAiMode && !hasUsedAiAssistant;

  const form = useForm<CreateJobPostFormValues>({
    resolver: zodResolver(createJobPostSchema), // Form sẽ kiểm tra dữ liệu theo schema này.
    mode: isAiDraftStep ? "onSubmit" : "onBlur",
    defaultValues: {
      // Giá trị ban đầu của form.
      title: "",
      requirementDescription: "",
      businessGoal: "",
      mainFeatures: "",
      budgets: 0,
      timeLineValue: 1,
      timeLineUnit: "WEEK",
      selectedSkillIds: [],
    },
  });
  const titleValue = form.watch("title");
  const canUseAiFromTitle =
    isAiDraftStep && titleValue.trim().length >= JOB_POST_TITLE_MIN_LENGTH;

  const createJobPostMutation = useMutation({
    mutationFn: jobPostApi.createJobPost,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["job-posts"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["my-job-posts"],
        }),
      ]);

      toast.success("Tạo bài đăng dự án thành công");
      navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTBROWSEJOB}`);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Tạo bài đăng dự án thất bại"));
    },
  });

  const aiDraftMutation = useMutation({
    mutationFn: jobPostApi.createJobPostByAIDraft,
    onSuccess: (response) => {
      const result = getAiDraftResult(response);

      if (result.isValid === false) {
        const message =
          result.rejectionReason?.trim() ||
          "Nội dung chưa phù hợp với một dự án công nghệ hoặc AI.";

        form.setError("title", { type: "server", message });
        toast.error(message);
        return;
      }

      const timeline = parseTimeline(getAiDraftTimeline(result));

      form.reset({
        title: result.title ?? "",
        requirementDescription: result.requirementDescription ?? "",
        businessGoal: result.businessGoal ?? "",
        mainFeatures: result.mainFeatures ?? "",
        budgets: result.budgets ?? 0,
        timeLineValue: timeline.value,
        timeLineUnit: timeline.unit,
        selectedSkillIds:
          result.skills?.map((skill) => skill.skillId) ??
          result.selectedSkillIds ??
          [],
      });

      setHasUsedAiAssistant(true);
      toast.success("AI đã tạo bản nháp. Vui lòng xem lại trước khi đăng.");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Tạo bản nháp bằng AI thất bại"));
    },
  });

  const handleUseAI = () => {
    if (aiDraftMutation.isPending) return;

    const values = form.getValues();
    const aiDraftPayload = buildCreateJobPostAiDraftPayload(
      values,
      values.title,
    );
    const aiDraftValues =
      createJobPostAiDraftSchema().safeParse(aiDraftPayload);

    if (!aiDraftValues.success) {
      const issue = aiDraftValues.error.issues[0];
      const fieldName = issue?.path[0];
      const formFieldName =
        fieldName === "title"
          ? "title"
          : fieldName === "budgets"
            ? "budgets"
            : fieldName === "timeLine"
              ? "timeLineValue"
              : fieldName === "selectedSkillIds"
                ? "selectedSkillIds"
                : "requirementDescription";
      const fieldError =
        issue?.message ?? "Vui lòng kiểm tra thông tin bài đăng dự án trước khi sử dụng AI";

      form.setError(formFieldName, {
        type: "manual",
        message: fieldError,
      });
      toast.error(fieldError);
      return;
    }

    form.clearErrors();
    aiDraftMutation.mutate(aiDraftValues.data);
  };

  const onSubmit = (values: CreateJobPostFormValues) => {
    if (createJobPostMutation.isPending) return;

    createJobPostMutation.mutate(buildCreateJobPostPayload(values));
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-10">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Tạo bài đăng dự án
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {isAiDraftStep
              ? "Bắt đầu với tiêu đề rõ ràng và các thông tin hữu ích, sau đó để AI hoàn thiện bản nháp."
              : "Xác định phạm vi và yêu cầu để tìm chuyên gia AI phù hợp."}
          </p>
        </div>
      </div>

      <form
        onSubmit={
          isAiDraftStep
            ? (event) => {
                event.preventDefault();
                handleUseAI();
              }
            : form.handleSubmit(onSubmit)
        }
        className="rounded-xl border bg-card p-8 shadow-sm"
      >
        <Controller
          name="title"
          control={form.control} // Cho controller biết control này thuộc form nào.
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Tiêu đề dự án</FieldLabel>

              <Input
                {...field} // Tương ứng với name, value, onChange, onBlur và ref.
                aria-invalid={fieldState.invalid} // Báo cho UI biết field này có lỗi hay không.
                placeholder="Ví dụ: Xây dựng chatbot AI hỗ trợ theo dõi đơn hàng thương mại điện tử"
                className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
              />
              <p className="text-xs text-muted-foreground">
                Sử dụng ít nhất {JOB_POST_TITLE_MIN_LENGTH} ký tự.
              </p>

              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {canUseAiFromTitle ? (
          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              disabled={aiDraftMutation.isPending}
              className="gap-2 rounded-md bg-[#FF8A00] font-bold text-white hover:bg-[#F97316]"
              onClick={handleUseAI}
            >
              <Bot className="size-4" />
              {aiDraftMutation.isPending ? "Đang tạo..." : "Sử dụng AI"}
            </Button>
          </div>
        ) : null}

        <>
            <Controller
              name="requirementDescription"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="mt-5" data-invalid={fieldState.invalid}>
                  <FieldLabel>Mô tả yêu cầu</FieldLabel>

                  <Textarea
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Mô tả vấn đề, dữ liệu hiện có và sản phẩm bàn giao mong đợi..."
                    className="resize-none border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                  />

                  {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="businessGoal"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="mt-5" data-invalid={fieldState.invalid}>
                  <FieldLabel>Mục tiêu kinh doanh</FieldLabel>

                  <Textarea
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Ví dụ: Cải thiện trải nghiệm khách hàng và tăng doanh số..."
                    className="resize-none border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                  />

                  {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="mainFeatures"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="mt-5" data-invalid={fieldState.invalid}>
                  <FieldLabel>Tính năng chính</FieldLabel>

                  <Textarea
                    {...field}
                    aria-invalid={fieldState.invalid}
                    rows={3}
                    placeholder="Ví dụ: Chatbot AI, đề xuất sản phẩm, theo dõi đơn hàng..."
                    className="resize-none border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                  />

                  {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <div className="my-8 border-t" />
            {/* Truyền form cho component con để quản lý field selectedSkillIds. */}
            <SkillSelect control={form.control} name="selectedSkillIds" />

            <div className="my-8 border-t" />
            <div className="grid gap-4 md:grid-cols-2">
              <Controller
                name="budgets"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Ngân sách (VND)</FieldLabel>

                    <Input
                      name={field.name}
                      ref={field.ref}
                      inputMode="numeric"
                      value={formatVndInput(field.value)}
                      onBlur={field.onBlur}
                      onChange={(event) =>
                        field.onChange(parseVndInput(event.target.value, 0))
                      }
                      aria-invalid={fieldState.invalid}
                      placeholder="Ví dụ: 5.000.000"
                      className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                    />

                    {fieldState.error && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="timeLineValue"
                control={form.control}
                render={({ field: valueField, fieldState: valueState }) => (
                  <Controller
                    name="timeLineUnit"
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
            <div className="my-8 border-t" />
        </>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
            Hủy
          </Button>

          {!isAiDraftStep ? (
            <Button
              type="submit"
              disabled={createJobPostMutation.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary-dark"
            >
              {createJobPostMutation.isPending ? "Đang đăng..." : "Đăng dự án"}
            </Button>
          ) : null}
        </div>
      </form>
    </div>
  );
}

export default CreateJobPost;

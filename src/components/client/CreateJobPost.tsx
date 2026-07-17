import { zodResolver } from "@hookform/resolvers/zod";
import { Bot } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
import { skillApi } from "@/services/skillApi";
import type { Skill } from "@/types/skill";
import { getApiErrorMessage } from "@/utils/apiErrorMessage";
import { buildCreateJobPostPayload } from "@/utils/jobPostForm.utils";
import { parseTimeline } from "@/utils/timeline";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import {
  JOB_POST_TITLE_MIN_WORDS,
  createJobPostAiDraftSchema,
  createJobPostSchema,
  type CreateJobPostFormValues,
} from "@/validation/createJobPost";

type JobPostAiDraftResult = {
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

  const { data: skills = [] } = useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: skillApi.getSkills,
    enabled: isAiDraftStep,
  });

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

      toast.success("Create job post successfully");
      navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTBROWSEJOB}`);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Create job post failed"));
    },
  });

  const aiDraftMutation = useMutation({
    mutationFn: jobPostApi.createJobPostByAIDraft,
    onSuccess: (response) => {
      const result = getAiDraftResult(response);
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
      toast.success("AI created a draft. Please review before posting.");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "AI draft failed"));
    },
  });

  const handleUseAI = () => {
    if (aiDraftMutation.isPending) return;

    const values = form.getValues();
    const selectedSkillIds = new Set(values.selectedSkillIds);
    const selectedSkills = skills.filter((skill) =>
      selectedSkillIds.has(skill.skillId),
    );
    const aiDraftPayload = buildCreateJobPostAiDraftPayload(
      values,
      values.title,
    );
    const aiDraftValues =
      createJobPostAiDraftSchema(selectedSkills).safeParse(aiDraftPayload);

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
        issue?.message ?? "Please check your job post details before using AI";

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
            Create Job Post
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {isAiDraftStep
              ? "Start with a clear title and any useful details, then let AI complete the draft."
              : "Define the scope and requirements to find the perfect AI expert."}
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
              <FieldLabel>Job title</FieldLabel>

              <Input
                {...field} // Tương ứng với name, value, onChange, onBlur và ref.
                aria-invalid={fieldState.invalid} // Báo cho UI biết field này có lỗi hay không.
                placeholder="e.g. Build an AI support chatbot for ecommerce order tracking automation"
                className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
              />
              <p className="text-xs text-muted-foreground">
                Use at least {JOB_POST_TITLE_MIN_WORDS} words.
              </p>

              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <>
            <Controller
              name="requirementDescription"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="mt-5" data-invalid={fieldState.invalid}>
                  <FieldLabel>Requirement description</FieldLabel>

                  <Textarea
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Describe the problem, data available, and expected deliverables..."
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
                  <FieldLabel>Business goal</FieldLabel>

                  <Textarea
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. Improve customer experience and increase sales..."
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
                  <FieldLabel>Main features</FieldLabel>

                  <Textarea
                    {...field}
                    aria-invalid={fieldState.invalid}
                    rows={3}
                    placeholder="e.g. AI chatbot, product recommendation, order tracking..."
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
                    <FieldLabel>Budget (VND)</FieldLabel>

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
                      placeholder="e.g. 5.000.000"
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
            Cancel
          </Button>

          {isAiDraftStep ? (
            <Button
              type="submit"
              disabled={aiDraftMutation.isPending}
              className="gap-2 bg-accent text-accent-foreground hover:bg-accent/80"
            >
              <Bot className="size-4" />
              {aiDraftMutation.isPending ? "Generating..." : "Generate Draft"}
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={createJobPostMutation.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary-dark"
            >
              {createJobPostMutation.isPending ? "Posting..." : "Post Job"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

export default CreateJobPost;

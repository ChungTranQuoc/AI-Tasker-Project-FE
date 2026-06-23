import { zodResolver } from "@hookform/resolvers/zod";
import { Bot } from "lucide-react";
import { useRef } from "react";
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
import { ROUTES } from "@/models/routePath";
import { jobPostApi } from "@/services/jobPostApi";
import { buildCreateJobPostPayload } from "@/utils/jobPostForm.utils";
import { parseTimeline } from "@/utils/timeline";
import {
  createJobPostSchema,
  type CreateJobPostFormValues,
} from "@/validation/createJobPost";

function CreateJobPost() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isSubmittingRef = useRef(false);
  const [searchParams] = useSearchParams(); //dùng để lấy parameter trên url

  const mode = searchParams.get("mode") ?? "manual";
  const isAiMode = mode === "ai"; //true

  const form = useForm<CreateJobPostFormValues>({
    resolver: zodResolver(createJobPostSchema), //form sẽ validate theo schema này
    mode: "onBlur",
    defaultValues: {
      //giá trị bạn đầu của form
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
      navigate(ROUTES.CLIENT_PAGE);
    },
    onError: () => {
      toast.error("Create job post failed");
    },
    onSettled: () => {
      isSubmittingRef.current = false;
    },
  });

  const aiDraftMutation = useMutation({
    mutationFn: jobPostApi.createJobPostByAIDraft,
    onSuccess: (response) => {
      const result = "result" in response ? response.result : response; //lấy data ra
      const timeline = parseTimeline(result.timeLine);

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

      toast.success("AI created a draft. Please review before posting.");
    },
    onError: () => {
      toast.error("AI draft failed");
    },
  });

  const handleUseAI = async () => {
    const isValid = await form.trigger(); //React Hook Form kiểm tra validate toàn bộ form ngay tại thời điểm đó.

    if (!isValid) {
      toast.error("Please fill all required fields before using AI");
      return;
    }

    aiDraftMutation.mutate(buildCreateJobPostPayload(form.getValues()));
  };

  const onSubmit = (values: CreateJobPostFormValues) => {
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    createJobPostMutation.mutate(buildCreateJobPostPayload(values));
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-10">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            Create Job Post
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Define the scope and requirements to find the perfect AI expert.
          </p>
        </div>

        {isAiMode && (
          <Button
            type="button" // nếu kh ghi type là submit cả form
            onClick={handleUseAI}
            disabled={aiDraftMutation.isPending} // nếu thấy đang call API ai thì ẩn nút
            className="gap-2 bg-emerald-400 text-emerald-950 hover:bg-emerald-500"
          >
            {/*  */}
            <Bot className="size-4" />
            {/* true or false */}
            {aiDraftMutation.isPending ? "Analyzing..." : "Use AI Assistant"}
          </Button>
        )}
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-xl border bg-white p-8 shadow-sm"
      >
        <Controller
          name="title"
          control={form.control} //cho controller biết control này thuộc form nào
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Job title</FieldLabel>

              <Input
                {...field} // <=> name, value, onChange, onBlur, ref
                aria-invalid={fieldState.invalid} // hiện ra Ui form này có đang bị lỗi hay không?
                placeholder="e.g. Fine-tune LLaMA 3 for Customer Support"
                className="h-11 border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
              />

              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="requirementDescription"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="mt-5" data-invalid={fieldState.invalid}>
              <div className="flex items-center justify-between">
                <FieldLabel>Requirement description</FieldLabel>

                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-700">
                  Markdown supported
                </span>
              </div>

              <Textarea
                {...field}
                aria-invalid={fieldState.invalid}
                placeholder="Describe the problem, data available, and expected deliverables..."
                className="resize-none border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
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
                className="resize-none border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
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
                className="resize-none border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
              />

              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="my-8 border-t" />
        {/* truyền form cho component con để nó quản lý field selectedSkillIds*/}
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
                  placeholder="e.g. 5000"
                  className="h-11 border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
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
        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={createJobPostMutation.isPending}
            className="bg-emerald-950 text-white hover:bg-emerald-900"
          >
            {createJobPostMutation.isPending ? "Posting..." : "Post Job"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CreateJobPost;

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import SkillSelect from "@/components/SkillSelect";
import TimelineInput from "@/components/common/TimelineInput";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateJobPost } from "@/hooks/useUpdateJobPost";
import { ROUTES } from "@/models/routePath";
import type { MyJobPost } from "@/types/myJobPost.type";
import { buildCreateJobPostPayload } from "@/utils/jobPostForm.utils";
import { parseTimeline } from "@/utils/timeline";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import {
  JOB_POST_TITLE_MIN_LENGTH,
  createJobPostSchema,
  type CreateJobPostFormValues,
} from "@/validation/createJobPost";

type UpdateJobPostLocationState = {
  jobPost?: MyJobPost;
};

function buildDefaultValues(jobPost?: MyJobPost): CreateJobPostFormValues {
  const timeline = parseTimeline(jobPost?.timeLine ?? "1 WEEK");

  return {
    title: jobPost?.title ?? "",
    requirementDescription: jobPost?.requirementDescription ?? "",
    businessGoal: jobPost?.businessGoal ?? "",
    mainFeatures: jobPost?.mainFeatures ?? "",
    budgets: jobPost?.budgets ?? 0,
    timeLineValue: timeline.value,
    timeLineUnit: timeline.unit,
    selectedSkillIds: jobPost?.skills?.map((skill) => skill.skillId) ?? [],
  };
}

function UpdateJobPost() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { jobPostId } = useParams();
  const parsedJobPostId = Number(jobPostId);

  const stateJobPost = (location.state as UpdateJobPostLocationState | null)
    ?.jobPost;

  // Nếu user reload trang edit, lấy lại data từ cache my-job-posts nếu có.
  const cachedJobPost = useMemo(() => {
    const myJobPosts = queryClient.getQueryData<MyJobPost[]>(["my-job-posts"]);

    return myJobPosts?.find(
      (item) => item.jobPostId === parsedJobPostId,
    );
  }, [parsedJobPostId, queryClient]);

  const jobPost = stateJobPost ?? cachedJobPost;
  const updateJobPostMutation = useUpdateJobPost(parsedJobPostId);

  const form = useForm<CreateJobPostFormValues>({
    resolver: zodResolver(createJobPostSchema),
    mode: "onBlur",
    defaultValues: buildDefaultValues(jobPost),
  });

  useEffect(() => {
    if (!jobPost) return;

    form.reset(buildDefaultValues(jobPost));
  }, [form, jobPost]);

  const handleSubmit = (values: CreateJobPostFormValues) => {
    if (!Number.isFinite(parsedJobPostId)) {
      toast.error("Mã bài đăng dự án không hợp lệ");
      return;
    }

    updateJobPostMutation.mutate(buildCreateJobPostPayload(values), {
      onSuccess: () => {
        toast.success("Cập nhật bài đăng dự án thành công");
        navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTMYJOBPOST}`);
      },
      onError: () => {
        toast.error("Cập nhật bài đăng dự án thất bại");
      },
    });
  };

  if (!jobPost) {
    return (
      <div className="mx-auto w-full max-w-3xl px-6 py-10">
        <div className="rounded-xl border bg-card p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-foreground">
            Không thể tải bài đăng dự án
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Vui lòng mở trang này từ mục Bài đăng dự án của tôi để biểu mẫu tải dữ liệu bài đăng đã chọn.
          </p>
          <Button
            type="button"
            className="mt-6"
            onClick={() => navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.CLIENTMYJOBPOST}`)}
          >
            Quay lại Bài đăng dự án của tôi
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Cập nhật bài đăng dự án
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Chỉnh sửa thông tin bài đăng dự án và lưu thay đổi.
        </p>
      </div>

      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="rounded-xl border bg-card p-8 shadow-sm"
      >
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Tiêu đề dự án</FieldLabel>
              <Input
                {...field}
                aria-invalid={fieldState.invalid}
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
                placeholder="Liệt kê các tính năng chính hoặc chức năng mong đợi..."
                className="resize-none border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Controller
            name="budgets"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Ngân sách (VND)</FieldLabel>
                <Input
                  inputMode="numeric"
                  value={formatVndInput(field.value)}
                  onChange={(event) =>
                    field.onChange(parseVndInput(event.target.value, 0))
                  }
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                  aria-invalid={fieldState.invalid}
                  placeholder="Nhập ngân sách"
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

        <div className="mt-5">
          <SkillSelect control={form.control} name="selectedSkillIds" />
        </div>

        <div className="my-8 border-t" />
        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={updateJobPostMutation.isPending}
            className="bg-primary text-primary-foreground hover:bg-primary-dark"
          >
            {updateJobPostMutation.isPending ? "Đang lưu..." : "Lưu thay đổi"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default UpdateJobPost;

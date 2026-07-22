import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const JOB_POST_TITLE_MIN_WORDS = 10;

const countWords = (value: string) =>
  value.trim().split(/\s+/).filter(Boolean).length;

const hasMinimumWords = (value: string) =>
  countWords(value) >= JOB_POST_TITLE_MIN_WORDS;

export const createJobPostSchema = z.object({
  title: z
    .string()
    .trim()
    .refine(hasMinimumWords, {
      message: `Tiêu đề dự án phải có ít nhất ${JOB_POST_TITLE_MIN_WORDS} từ`,
    }),
  requirementDescription: z
    .string()
    .min(20, errorForms.MIN("Mô tả yêu cầu", 20)),
  businessGoal: z.string().min(5, errorForms.MIN("Mục tiêu kinh doanh", 5)),
  mainFeatures: z.string().min(5, errorForms.MIN("Tính năng chính", 5)),
  budgets: z.number().min(1, errorForms.GEATER("Ngân sách", 1)),
  timeLineValue: z
    .number()
    .int("Thời gian phải là số nguyên")
    .min(1, "Thời gian phải lớn hơn 0"),
  timeLineUnit: z.enum(["DAY", "WEEK", "MONTH"]),
  selectedSkillIds: z.array(z.number()).min(1, errorForms.FIELD_REQUIRED("Kỹ năng cần thiết")),
});

const optionalAiTextSchema = z.string().trim().optional();

export const createJobPostAiDraftSchema = () =>
  z.object({
    title: z.string().trim().min(1, errorForms.FIELD_REQUIRED("Tiêu đề")),
    requirementDescription: optionalAiTextSchema,
    businessGoal: optionalAiTextSchema,
    mainFeatures: optionalAiTextSchema,
    budgets: z.number().positive(errorForms.GEATER("Ngân sách", 0)).optional(),
    timeLine: optionalAiTextSchema,
    selectedSkillIds: z.array(z.number().int().positive()).optional(),
  });

export type CreateJobPostFormValues = z.infer<typeof createJobPostSchema>;
export type CreateJobPostAiDraftFormValues = z.infer<
  ReturnType<typeof createJobPostAiDraftSchema>
>;

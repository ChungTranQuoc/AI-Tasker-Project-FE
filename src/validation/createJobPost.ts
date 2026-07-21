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
      message: `Job title must contain at least ${JOB_POST_TITLE_MIN_WORDS} words`,
    }),
  requirementDescription: z
    .string()
    .min(20, errorForms.MIN("Requirement Description", 20)),
  businessGoal: z.string().min(5, errorForms.MIN("Business goal", 5)),
  mainFeatures: z.string().min(5, errorForms.MIN("Main features", 5)),
  budgets: z.number().min(1, errorForms.GEATER("Budgets", 1)),
  timeLineValue: z
    .number()
    .int("Timeline must be a whole number")
    .min(1, "Timeline must be greater than 0"),
  timeLineUnit: z.enum(["DAY", "WEEK", "MONTH"]),
  selectedSkillIds: z.array(z.number()).min(1, errorForms.FIELD_REQUIRED("Required skills")),
});

const optionalAiTextSchema = z.string().trim().optional();

export const createJobPostAiDraftSchema = () =>
  z.object({
    title: z.string().trim().min(1, errorForms.FIELD_REQUIRED("Title")),
    requirementDescription: optionalAiTextSchema,
    businessGoal: optionalAiTextSchema,
    mainFeatures: optionalAiTextSchema,
    budgets: z.number().positive(errorForms.GEATER("Budgets", 0)).optional(),
    timeLine: optionalAiTextSchema,
    selectedSkillIds: z.array(z.number().int().positive()).optional(),
  });

export type CreateJobPostFormValues = z.infer<typeof createJobPostSchema>;
export type CreateJobPostAiDraftFormValues = z.infer<
  ReturnType<typeof createJobPostAiDraftSchema>
>;

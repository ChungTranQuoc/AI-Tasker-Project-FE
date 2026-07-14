import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const createJobPostSchema = z.object({
  title: z.string().min(5, errorForms.MIN("title", 5)),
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

export const createJobPostAiDraftSchema = createJobPostSchema.pick({
  title: true,
});

export type CreateJobPostFormValues = z.infer<typeof createJobPostSchema>;
export type CreateJobPostAiDraftFormValues = z.infer<
  typeof createJobPostAiDraftSchema
>;

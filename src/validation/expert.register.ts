import * as z from "zod";
import { userSchema } from "./auth";
import { errorForms } from "@/components/error/errorForm";

const expertRegisterUserSchema = userSchema.omit({
  role: true,
});

export const expertRegisterValidation = z.object({
  user: expertRegisterUserSchema,

  bio: z
    .string()
    .min(5, errorForms.MIN("bio", 5))
    .max(500, errorForms.MAX("bio", 500)),

  selectedCategoryId: z
    .number()
    .min(1, errorForms.FIELD_REQUIRED("Category")),

  selectedSkillIds: z
    .array(z.number())
    .min(1, errorForms.FIELD_REQUIRED("Skills")),

  yearsOfExperience: z
    .number()
    .min(0, "years of experience must be at least 0"),

  portfolioUrl: z.string().url().nullable().optional().or(z.literal("")),

  certificateUrl: z
    .string()
    .min(1, errorForms.FIELD_REQUIRED("Certificate URL"))
    .url("Certificate URL must be a valid URL"),
});

export type ExpertRegisterFormValues = z.infer<
  typeof expertRegisterValidation
>;

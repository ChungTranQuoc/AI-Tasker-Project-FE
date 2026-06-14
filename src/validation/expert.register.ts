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

  category: z
    .string()
    .min(5, errorForms.MIN("category", 5))
    .max(200, errorForms.MAX("category", 200)),

  skills: z
    .string()
    .min(5, errorForms.MIN("skills", 5))
    .max(500, errorForms.MAX("skills", 500)),

  yearsOfExperience: z
    .number()
    .min(0, "years of experience must be at least 0"),

  portfolioUrl: z.string().url().nullable().optional().or(z.literal("")),
});

export type ExpertRegisterFormValues = z.infer<
  typeof expertRegisterValidation
>;

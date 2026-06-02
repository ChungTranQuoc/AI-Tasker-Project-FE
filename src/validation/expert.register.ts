import * as z from "zod";
import { userSchema } from "./auth";
import { errorForms } from "@/components/error/errorForm";

export const expertRegisterValidation = z.object({
  user: userSchema,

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

  yearsOfExperience: z.coerce
    .number()
    .min(0, "years of experience must be at least 0"),

  portfolioUrl: z
    .string()
    .min(5, errorForms.MIN("portfolio url", 5))
    .max(500, errorForms.MAX("portfolio url", 500)),
});

export type ExpertRegisterFormValues = z.infer<
  typeof expertRegisterValidation
>;
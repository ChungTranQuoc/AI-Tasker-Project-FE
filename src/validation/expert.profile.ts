import { errorForms } from "@/components/error/errorForm";
import { userSchema } from "./auth";
import z from "zod";



const expertProfileUserSchema = userSchema.omit({
  password: true,
});

export const expertProfileValidation = z.object({
  user: expertProfileUserSchema,

  expertProfileId: z.number(),

  bio: z
    .string()
    .min(5, errorForms.MIN("bio", 5))
    .max(500, errorForms.MAX("bio", 500)),

  category: z
    .string()
    .min(2, errorForms.MIN("category", 2))
    .max(100, errorForms.MAX("category", 100)),

  skills: z
    .string()
    .min(2, errorForms.MIN("skills", 2))
    .max(300, errorForms.MAX("skills", 300)),

  yearsOfExperience: z
    .number()
    .min(0, "years of experience must be at least 0"),

  portfolioUrl: z
    .string()
    .url(errorForms.INVALID("portfolio url"))
    .nullable()
    .optional(),

  rating: z.number().optional(),
  completedProjects: z.number().optional(),
});

export type ExpertProfileFormValues = z.infer<
  typeof expertProfileValidation
>;
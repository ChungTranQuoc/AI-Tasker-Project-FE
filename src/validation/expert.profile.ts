import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const expertProfileValidation = z.object({
  userId: z.number().optional(),
  expertProfileId: z.number().optional(),

  avatarUrl: z.string().url().nullable().optional(),

  fullName: z
    .string()
    .min(5, errorForms.MIN("full name", 5))
    .max(50, errorForms.MAX("full name", 50)),

  username: z
    .string()
    .min(5, errorForms.MIN("username", 5))
    .max(50, errorForms.MAX("username", 50)),

  phone: z.string().regex(/^\d{10}$/, errorForms.INVALID("phone")),

  email: z.string().email(errorForms.INVALID("your email")),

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
    .string()
    .min(1, errorForms.MIN("years of experience", 1))
    .max(50, errorForms.MAX("years of experience", 50)),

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
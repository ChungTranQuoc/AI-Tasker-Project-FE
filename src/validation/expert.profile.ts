import { errorForms } from "@/components/error/errorForm";
import { userSchema } from "./auth";
import z from "zod";



const expertProfileUserSchema = userSchema.omit({
  password: true,
  role: true,
});

export const expertProfileValidation = z.object({
  user: expertProfileUserSchema,

  expertProfileId: z.number(),

  bio: z
    .string()
    .min(5, errorForms.MIN("phần giới thiệu", 5))
    .max(500, errorForms.MAX("phần giới thiệu", 500)),

  category: z
    .string()
    .min(2, errorForms.MIN("danh mục", 2))
    .max(100, errorForms.MAX("danh mục", 100)),

  skills: z
    .string()
    .min(2, errorForms.MIN("kỹ năng", 2))
    .max(300, errorForms.MAX("kỹ năng", 300)),

  yearsOfExperience: z
    .number()
    .min(0, "Số năm kinh nghiệm phải từ 0 trở lên"),

  rating: z.number().optional(),
  completedProjects: z.number().optional(),
});

export type ExpertProfileFormValues = z.infer<
  typeof expertProfileValidation
>;

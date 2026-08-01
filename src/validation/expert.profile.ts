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

  categoryId: z.number().int().positive("Vui lòng chọn danh mục"),

  skillIds: z
    .array(z.number().int().positive())
    .min(1, "Vui lòng chọn ít nhất một kỹ năng"),

  yearsOfExperience: z
    .number()
    .min(0, "Số năm kinh nghiệm phải từ 0 trở lên"),

  rating: z.number().optional(),
  completedProjects: z.number().optional(),
});

export type ExpertProfileFormValues = z.infer<
  typeof expertProfileValidation
>;

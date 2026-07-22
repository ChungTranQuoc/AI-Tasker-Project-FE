import * as z from "zod";
import { userSchema } from "./auth";
import { errorForms } from "@/components/error/errorForm";

const expertRegisterUserSchema = userSchema.omit({
  role: true,
});

const certificatePdfSchema = z
  .custom<File | null>(
    (value) => value === null || value instanceof File,
    "Chứng chỉ phải là tệp PDF",
  )
  .refine((file) => file instanceof File, {
    message: errorForms.FIELD_REQUIRED("Chứng chỉ PDF"),
  })
  .refine(
    (file) =>
      file instanceof File &&
      (file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")),
    "Chứng chỉ phải là tệp PDF",
  )
  .refine(
    (file) => file instanceof File && file.size <= 10 * 1024 * 1024,
    "Chứng chỉ PDF phải có dung lượng tối đa 10 MB",
  );

export const expertRegisterValidation = z.object({
  user: expertRegisterUserSchema,

  bio: z
    .string()
    .min(5, errorForms.MIN("phần giới thiệu", 5))
    .max(500, errorForms.MAX("phần giới thiệu", 500)),

  selectedCategoryId: z
    .number()
    .min(1, errorForms.FIELD_REQUIRED("Danh mục")),

  selectedSkillIds: z
    .array(z.number())
    .min(1, errorForms.FIELD_REQUIRED("Kỹ năng")),

  yearsOfExperience: z
    .number()
    .min(0, "Số năm kinh nghiệm phải từ 0 trở lên"),

  certificateFile: certificatePdfSchema,
});

export type ExpertRegisterFormValues = z.input<typeof expertRegisterValidation>;

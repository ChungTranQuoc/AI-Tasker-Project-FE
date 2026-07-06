import * as z from "zod";
import { userSchema } from "./auth";
import { errorForms } from "@/components/error/errorForm";

const expertRegisterUserSchema = userSchema.omit({
  role: true,
});

const certificatePdfSchema = z
  .custom<File | null>(
    (value) => value === null || value instanceof File,
    "Certificate must be a PDF file",
  )
  .refine((file) => file instanceof File, {
    message: errorForms.FIELD_REQUIRED("Certificate PDF"),
  })
  .refine(
    (file) =>
      file instanceof File &&
      (file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")),
    "Certificate must be a PDF file",
  )
  .refine(
    (file) => file instanceof File && file.size <= 10 * 1024 * 1024,
    "Certificate PDF must be 10MB or smaller",
  );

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

  certificateFile: certificatePdfSchema,
});

export type ExpertRegisterFormValues = z.input<typeof expertRegisterValidation>;

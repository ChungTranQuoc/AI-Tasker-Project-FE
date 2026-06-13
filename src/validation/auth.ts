import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const userSchema = z.object({
  username: z
    .string()
    .min(5, errorForms.MIN("username", 5))
    .max(50, errorForms.MAX("username", 50)),

  password: z.string(),
  role: z.string(),

  email: z.string().email(errorForms.INVALID("your email")),

  fullName: z
    .string()
    .min(5, errorForms.MIN("full name", 5))
    .max(50, errorForms.MAX("full name", 50)),

  phone: z.string().regex(/^\d{10}$/, errorForms.INVALID("phone")),

  avatarUrl: z.string().url().nullable().optional(),
});
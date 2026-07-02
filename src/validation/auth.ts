import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const userSchema = z.object({
  username: z
    .string()
    .min(5, errorForms.MIN("username", 5))
    .max(50, errorForms.MAX("username", 50)),

  password: z.string().min(8, errorForms.MIN("password", 8)),
  role: z.string(),

  email: z.string().email(errorForms.INVALID("your email")),

  fullName: z
    .string()
    .min(5, errorForms.MIN("full name", 5))
    .max(30, errorForms.MAX("full name", 30)),

  phone: z
    .string()
    .regex(/^(0|84)(3|5|7|8|9)[0-9]{8}$/, errorForms.INVALID("phone")),

  avatarUrl: z.string().url().nullable().optional(),
});

import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const userSchema = z.object({
  username: z
    .string()
    .min(5, errorForms.MIN("tên người dùng", 5))
    .max(50, errorForms.MAX("tên người dùng", 50)),

  password: z.string().min(8, errorForms.MIN("mật khẩu", 8)),
  role: z.string(),

  email: z.string().email(errorForms.INVALID("email của bạn")),

  fullName: z
    .string()
    .min(5, errorForms.MIN("họ và tên", 5))
    .max(30, errorForms.MAX("họ và tên", 30)),

  phone: z
    .string()
    .regex(/^(0|84)(3|5|7|8|9)[0-9]{8}$/, errorForms.INVALID("số điện thoại")),

  avatarUrl: z.string().url().nullable().optional(),
});

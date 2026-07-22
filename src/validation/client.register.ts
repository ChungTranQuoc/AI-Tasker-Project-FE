import * as z from "zod";
import { userSchema } from "./auth";
import { errorForms } from "@/components/error/errorForm";

const clientRegisterUserSchema = userSchema.omit({
  role: true,
});

export const clientRegisterValidation = z.object({
  user: clientRegisterUserSchema,
  companyName: z
    .string()
    .min(5, errorForms.MIN("tên công ty", 5))
    .max(200, errorForms.MAX("tên công ty", 200)),

  contactName: z
    .string()
    .min(5, errorForms.MIN("tên người liên hệ", 5))
    .max(200, errorForms.MAX("tên người liên hệ", 200)),

  description: z
    .string()
    .min(5, errorForms.MIN("mô tả", 5))
    .max(500, errorForms.MAX("mô tả", 500)),

  businessField: z
    .string()
    .min(5, errorForms.MIN("lĩnh vực kinh doanh", 5))
    .max(500, errorForms.MAX("lĩnh vực kinh doanh", 500)),

  address: z
    .string()
    .min(5, errorForms.MIN("địa chỉ", 5))
    .max(500, errorForms.MAX("địa chỉ", 500)),
});
export type ClientRegisterFormValues = z.infer<typeof clientRegisterValidation>;

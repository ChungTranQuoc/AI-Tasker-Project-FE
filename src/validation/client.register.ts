import * as z from "zod";
import { userSchema } from "./auth";
import { errorForms } from "@/components/error/errorForm";

export const clientRegisterValidation = z.object({
  user: userSchema,
  companyName: z
    .string()
    .min(5, errorForms.MIN("company name", 5))
    .max(200, errorForms.MAX("company name", 200)),
  contactName: z
    .string()
    .min(5, errorForms.MIN("company name", 5))
    .max(200, errorForms.MAX("company name", 200)),
  description: z
    .string()
    .min(5, errorForms.MIN("company name", 5))
    .max(500, errorForms.MAX("company name", 500)),
  businessField: z
    .string()
    .min(5, errorForms.MIN("company name", 5))
    .max(500, errorForms.MAX("company name", 500)),
  address: z
    .string()
    .min(5, errorForms.MIN("company name", 5))
    .max(500, errorForms.MAX("company name", 500)),
});
export type ClientRegisterFormValues = z.infer<typeof clientRegisterValidation>;
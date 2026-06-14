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
    .min(5, errorForms.MIN("company name", 5))
    .max(200, errorForms.MAX("company name", 200)),

  contactName: z
    .string()
    .min(5, errorForms.MIN("contact name", 5))
    .max(200, errorForms.MAX("contact name", 200)),

  description: z
    .string()
    .min(5, errorForms.MIN("description", 5))
    .max(500, errorForms.MAX("description", 500)),

  businessField: z
    .string()
    .min(5, errorForms.MIN("business field", 5))
    .max(500, errorForms.MAX("business field", 500)),

  address: z
    .string()
    .min(5, errorForms.MIN("address", 5))
    .max(500, errorForms.MAX("address", 500)),
});
export type ClientRegisterFormValues = z.infer<typeof clientRegisterValidation>;

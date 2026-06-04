import * as z from "zod";
import { userSchema } from "./auth";

//omit lấy schema cũ nhưng bỏ bớt field đi
const clientProfileUserSchema = userSchema.omit({
  password: true,
});

export const clientProfileValidation = z.object({
  user: clientProfileUserSchema,
  clientProfileId: z.number(),
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  contactName: z.string().min(2, "Contact name must be at least 2 characters"),
  businessField: z.string().min(2, "Business field is required"),
  address: z.string().min(2, "Address is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
});

export type ClientProfileFormValues = z.infer<typeof clientProfileValidation>;

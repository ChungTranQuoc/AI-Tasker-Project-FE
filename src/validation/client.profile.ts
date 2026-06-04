import * as z from "zod";

export const clientProfileValidation = z.object({
  avatarUrl: z.string().nullable().optional(),

  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  phone: z.string().min(9, "Phone must be at least 9 characters"),
  email: z.string().email("Invalid email"),

  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  contactName: z.string().min(2, "Contact name must be at least 2 characters"),
  businessField: z.string().min(2, "Business field is required"),
  address: z.string().min(2, "Address is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
});

export type ClientProfileFormValues = z.infer<typeof clientProfileValidation>;
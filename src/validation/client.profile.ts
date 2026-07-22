import * as z from "zod";
import { userSchema } from "./auth";

//omit lấy schema cũ nhưng bỏ bớt field đi
const clientProfileUserSchema = userSchema.omit({
  password: true,
});

export const clientProfileValidation = z.object({
  user: clientProfileUserSchema,
  clientProfileId: z.number(),
  companyName: z.string().min(2, "Tên công ty phải có ít nhất 2 ký tự"),
  contactName: z.string().min(2, "Tên người liên hệ phải có ít nhất 2 ký tự"),
  businessField: z.string().min(2, "Vui lòng nhập lĩnh vực kinh doanh"),
  address: z.string().min(2, "Vui lòng nhập địa chỉ"),
  description: z.string().min(5, "Mô tả phải có ít nhất 5 ký tự"),
});

export type ClientProfileFormValues = z.infer<typeof clientProfileValidation>;

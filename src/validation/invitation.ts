import z from "zod";

export const MIN_PROJECT_PRICE = 10_000;

export const invitationSchema = z.object({
  applicationId: z.number().int().positive(),
  projectTitle: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tiêu đề dự án")
    .max(255, "Tiêu đề dự án quá dài"),
  finalRequirement: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập yêu cầu cuối cùng"),
  expectedOutput: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập kết quả mong đợi"),
  acceptanceCriteria: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tiêu chí nghiệm thu"),
  finalOfferedPrice: z
    .number()
    .min(
      MIN_PROJECT_PRICE,
      "Giá toàn bộ dự án phải từ 10.000 VND trở lên",
    ),
  finalTimelineValue: z
    .number()
    .int("Thời gian phải là số nguyên")
    .min(1, "Thời gian phải lớn hơn 0"),
  finalTimelineUnit: z.enum(["DAY", "WEEK", "MONTH"]),
  clientAcceptedTerms: z.boolean().refine((accepted) => accepted, {
    message: "Bạn phải chấp nhận điều khoản nền tảng trước khi gửi",
  }),
});

export type InvitationFormValues = z.infer<typeof invitationSchema>;

import z from "zod";

function getTextLengthFromHtml(html: string): number {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim().length;
}

// Kiểm tra dữ liệu form ứng tuyển job post.
export const applicationSchema = z.object({
  expectedPrice: z
    .number()
    .min(0, "Mức giá mong muốn phải từ 0 trở lên"),

  estimatedTimelineValue: z
    .number()
    .int("Thời gian phải là số nguyên")
    .min(1, "Thời gian phải lớn hơn 0"),

  estimatedTimelineUnit: z.enum(["DAY", "WEEK", "MONTH"]),

  shortMessage: z
    .string()
    .max(1000, "Tin nhắn không được vượt quá 1.000 ký tự")
    .optional(),
});
export type ApplicationFormValues = z.infer<typeof applicationSchema>;

// Form proposal lưu technologies dưới dạng mảng để render tag.
export const proposalSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Tiêu đề đề xuất phải có ít nhất 3 ký tự")
    .max(200, "Tiêu đề đề xuất không được vượt quá 200 ký tự"),

  technologies: z
    .array(z.string())
    .max(20, "Bạn chỉ có thể nhập tối đa 20 công nghệ"),

  // Chuỗi HTML được tạo từ Tiptap editor.
  detailContent: z
    .string()
    .refine(
      (html) => getTextLengthFromHtml(html) >= 20,
      "Chi tiết giải pháp phải có ít nhất 20 ký tự",
    ),

  priceToUnlock: z
    .number()
    .min(0, "Giá mở khóa phải từ 0 trở lên"),
});
export type ProposalFormValues = z.infer<typeof proposalSchema>;

export const defaultApplicationValues: ApplicationFormValues = {
  expectedPrice: 0,
  estimatedTimelineValue: 1,
  estimatedTimelineUnit: "WEEK",
  shortMessage: "",
};

export const defaultProposalValues: ProposalFormValues = {
  title: "",
  technologies: [],
  detailContent: "",
  priceToUnlock: 0,
};

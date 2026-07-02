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
    .min(0, "Expected price must be greater than or equal to 0"),

  estimatedTimelineValue: z
    .number()
    .int("Timeline must be a whole number")
    .min(1, "Timeline must be greater than 0"),

  estimatedTimelineUnit: z.enum(["DAY", "WEEK", "MONTH"]),

  shortMessage: z
    .string()
    .max(1000, "Message must not exceed 1000 characters")
    .optional(),
});
export type ApplicationFormValues = z.infer<typeof applicationSchema>;

// Form proposal lưu technologies dưới dạng mảng để render tag.
export const proposalSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Proposal title must contain at least 3 characters")
    .max(200, "Proposal title must not exceed 200 characters"),

  technologies: z
    .array(z.string())
    .max(20, "You can enter a maximum of 20 technologies"),

  // Chuỗi HTML được tạo từ Tiptap editor.
  detailContent: z
    .string()
    .refine(
      (html) => getTextLengthFromHtml(html) >= 20,
      "Solution detail must contain at least 20 characters",
    ),

  priceToUnlock: z
    .number()
    .min(0, "Unlock price must be greater than or equal to 0"),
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

import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const createProposalSchema = z.object({
  title: z.string().min(5, errorForms.MIN("Proposal title", 5)),
  summary: z.string().min(10, errorForms.MIN("Summary", 10)),
  technologies: z.string().min(2, errorForms.MIN("Technologies", 2)),
  detailContent: z.string().min(20, errorForms.MIN("Detail content", 20)),
  priceToUnlock: z
    .number()
    .min(0, "Price to unlock must be greater than or equal to 0"),
});

export type CreateProposalFormValues = z.infer<typeof createProposalSchema>;

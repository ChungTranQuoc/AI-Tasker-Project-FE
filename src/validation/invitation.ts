import z from "zod";

export const invitationSchema = z.object({
  applicationId: z.number().int().positive(),
  projectTitle: z
    .string()
    .trim()
    .min(1, "Project title is required")
    .max(255, "Project title is too long"),
  finalRequirement: z
    .string()
    .trim()
    .min(1, "Final requirement is required"),
  expectedOutput: z
    .string()
    .trim()
    .min(1, "Expected output is required"),
  acceptanceCriteria: z
    .string()
    .trim()
    .min(1, "Acceptance criteria is required"),
  finalOfferedPrice: z
    .number()
    .positive("Final offered price must be greater than 0"),
  finalTimelineValue: z
    .number()
    .int("Timeline must be a whole number")
    .min(1, "Timeline must be greater than 0"),
  finalTimelineUnit: z.enum(["DAY", "WEEK", "MONTH"]),
  clientAcceptedTerms: z.boolean().refine((accepted) => accepted, {
    message: "You must accept the platform terms before sending",
  }),
});

export type InvitationFormValues = z.infer<typeof invitationSchema>;

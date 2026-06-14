import { errorForms } from "@/components/error/errorForm";
import z from "zod";

export const createAIServiceSchema = z.object({
  serviceName: z.string().min(5, errorForms.MIN("Service name", 5)),
  serviceDescription: z
    .string()
    .min(20, errorForms.MIN("Service description", 20)),
  serviceFee: z.number().min(1, errorForms.GEATER("Service fee", 1)),
  serviceImage: z.string().min(1, errorForms.FIELD_REQUIRED("Service image")),
  videoDemo: z.string().min(1, errorForms.FIELD_REQUIRED("Video demo")),
  selectedCategoryId: z.number().min(1, errorForms.FIELD_REQUIRED("Category")),
  selectedSkillIds: z
    .array(z.number())
    .min(1, errorForms.FIELD_REQUIRED("Required skills")),
});

export type CreateAIServiceFormValues = z.infer<typeof createAIServiceSchema>;

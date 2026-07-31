import z from "zod";
import {
  categoryIdSchema,
  documentFileSchema,
  imageFileSchema,
  serviceDescriptionSchema,
  serviceFeeSchema,
  serviceNameSchema,
  skillIdsSchema,
  sourceFileSchema,
  videoFileSchema,
} from "@/validation/aiServiceRules";

export const createAIServiceSchema = z.object({
  serviceName: serviceNameSchema,
  serviceDescription: serviceDescriptionSchema,
  serviceFee: serviceFeeSchema,
  serviceImage: imageFileSchema(true),
  videoDemo: videoFileSchema(true),
  selectedCategoryId: categoryIdSchema,
  selectedSkillIds: skillIdsSchema,
  docFile: documentFileSchema(true),
  sourceFile: sourceFileSchema(true),
});

export type CreateAIServiceFormValues = z.infer<typeof createAIServiceSchema>;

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

export const updateAIServiceSchema = z.object({
  serviceName: serviceNameSchema,
  serviceDescription: serviceDescriptionSchema,
  serviceFee: serviceFeeSchema,
  serviceImage: imageFileSchema(false),
  videoDemo: videoFileSchema(false),
  selectedCategoryId: categoryIdSchema,
  selectedSkillIds: skillIdsSchema,
  docFile: documentFileSchema(false),
  sourceFile: sourceFileSchema(false),
});

export type UpdateAIServiceFormValues = z.infer<typeof updateAIServiceSchema>;

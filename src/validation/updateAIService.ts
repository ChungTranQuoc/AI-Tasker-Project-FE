import { errorForms } from "@/components/error/errorForm";
import z from "zod";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const MAX_VIDEO_SIZE = 50 * 1024 * 1024;
const MAX_DOCUMENT_SIZE = 20 * 1024 * 1024;
const MAX_SOURCE_SIZE = 100 * 1024 * 1024;

function isFile(value: unknown): value is File {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    "size" in value &&
    "type" in value
  );
}

const optionalFileSchema = z
  .custom<File | undefined>(
    (value) => value === undefined || isFile(value),
  )
  .refine(
    (file) => !file || file.type.startsWith("image/"),
    "Service image must be an image file",
  )
  .refine(
    (file) => !file || file.size <= MAX_IMAGE_SIZE,
    "Service image must be smaller than 10MB",
  );

const optionalVideoSchema = z
  .custom<File | undefined>(
    (value) => value === undefined || isFile(value),
  )
  .refine(
    (file) =>
      !file ||
      file.type.startsWith("video/") ||
      file.type.startsWith("audio/") ||
      /\.(mp4|webm|mov|mp3|wav|m4a)$/i.test(file.name),
    "Video demo must be MP4, WEBM, MOV, MP3, WAV, or M4A",
  )
  .refine(
    (file) => !file || file.size <= MAX_VIDEO_SIZE,
    "Video demo must be smaller than 50MB",
  );

const optionalDocFileSchema = z
  .custom<File | undefined>(
    (value) => value === undefined || isFile(value),
  )
  .refine(
    (file) =>
      !file || /\.(doc|docx|pdf)$/i.test(file.name),
    "Document file must be .doc, .docx, or .pdf",
  )
  .refine(
    (file) => !file || file.size <= MAX_DOCUMENT_SIZE,
    "Document file must be smaller than 20MB",
  );

const optionalSourceFileSchema = z
  .custom<File | undefined>(
    (value) => value === undefined || isFile(value),
  )
  .refine(
    (file) => !file || /\.(zip|rar)$/i.test(file.name),
    "Source file must be .zip or .rar",
  )
  .refine(
    (file) => !file || file.size <= MAX_SOURCE_SIZE,
    "Source file must be smaller than 100MB",
  );

export const updateAIServiceSchema = z.object({
  serviceName: z.string().min(5, errorForms.MIN("Service name", 5)),
  serviceDescription: z
    .string()
    .min(20, errorForms.MIN("Service description", 20)),
  serviceFee: z.number().min(1, errorForms.GEATER("Service fee", 1)),
  serviceImage: optionalFileSchema,
  videoDemo: optionalVideoSchema,
  selectedCategoryId: z.number().min(1, errorForms.FIELD_REQUIRED("Category")),
  selectedSkillIds: z
    .array(z.number())
    .min(1, errorForms.FIELD_REQUIRED("Required skills")),
  docFile: optionalDocFileSchema,
  sourceFile: optionalSourceFileSchema,
});

export type UpdateAIServiceFormValues = z.infer<typeof updateAIServiceSchema>;

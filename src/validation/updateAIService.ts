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
    "Ảnh dịch vụ phải là tệp hình ảnh",
  )
  .refine(
    (file) => !file || file.size <= MAX_IMAGE_SIZE,
    "Ảnh dịch vụ phải nhỏ hơn 10 MB",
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
    "Video demo phải có định dạng MP4, WEBM, MOV, MP3, WAV hoặc M4A",
  )
  .refine(
    (file) => !file || file.size <= MAX_VIDEO_SIZE,
    "Video demo phải nhỏ hơn 50 MB",
  );

const optionalDocFileSchema = z
  .custom<File | undefined>(
    (value) => value === undefined || isFile(value),
  )
  .refine(
    (file) =>
      !file || /\.(doc|docx|pdf)$/i.test(file.name),
    "Tệp tài liệu phải có định dạng .doc, .docx hoặc .pdf",
  )
  .refine(
    (file) => !file || file.size <= MAX_DOCUMENT_SIZE,
    "Tệp tài liệu phải nhỏ hơn 20 MB",
  );

const optionalSourceFileSchema = z
  .custom<File | undefined>(
    (value) => value === undefined || isFile(value),
  )
  .refine(
    (file) => !file || /\.(zip|rar)$/i.test(file.name),
    "Tệp nguồn phải có định dạng .zip hoặc .rar",
  )
  .refine(
    (file) => !file || file.size <= MAX_SOURCE_SIZE,
    "Tệp nguồn phải nhỏ hơn 100 MB",
  );

export const updateAIServiceSchema = z.object({
  serviceName: z.string().min(5, errorForms.MIN("Tên dịch vụ", 5)),
  serviceDescription: z
    .string()
    .min(20, errorForms.MIN("Mô tả dịch vụ", 20)),
  serviceFee: z.number().min(1, errorForms.GEATER("Phí dịch vụ", 1)),
  serviceImage: optionalFileSchema,
  videoDemo: optionalVideoSchema,
  selectedCategoryId: z.number().min(1, errorForms.FIELD_REQUIRED("Danh mục")),
  selectedSkillIds: z
    .array(z.number())
    .min(1, errorForms.FIELD_REQUIRED("Kỹ năng cần thiết")),
  docFile: optionalDocFileSchema,
  sourceFile: optionalSourceFileSchema,
});

export type UpdateAIServiceFormValues = z.infer<typeof updateAIServiceSchema>;

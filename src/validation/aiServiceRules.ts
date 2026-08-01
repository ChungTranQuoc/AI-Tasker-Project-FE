import { errorForms } from "@/components/error/errorForm";
import z from "zod";

const MB = 1024 * 1024;

export const AI_SERVICE_NAME_MAX_LENGTH = 100;
export const AI_SERVICE_DESCRIPTION_MAX_LENGTH = 2000;
export const AI_SERVICE_FEE_MIN = 10_000;
export const AI_SERVICE_FEE_MAX = 1_000_000_000;

const isFile = (value: unknown): value is File =>
  typeof File !== "undefined" && value instanceof File;

const hasExtension = (file: File, extensions: string[]) =>
  extensions.some((extension) => file.name.toLowerCase().endsWith(extension));

const fileSchema = (label: string, required: boolean) =>
  z.custom<File | undefined>(
    (value) => (required ? isFile(value) : value === undefined || isFile(value)),
    required ? errorForms.FIELD_REQUIRED(label) : `${label} không hợp lệ`,
  );

const nonEmptyFile = <T extends z.ZodType<File | undefined>>(schema: T, label: string) =>
  schema.refine((file) => !file || file.size > 0, `${label} không được rỗng`);

export const serviceNameSchema = z
  .string()
  .trim()
  .min(5, errorForms.MIN("Tên dịch vụ", 5))
  .max(
    AI_SERVICE_NAME_MAX_LENGTH,
    errorForms.MAX("Tên dịch vụ", AI_SERVICE_NAME_MAX_LENGTH),
  );

export const serviceDescriptionSchema = z
  .string()
  .trim()
  .min(20, errorForms.MIN("Mô tả dịch vụ", 20))
  .max(
    AI_SERVICE_DESCRIPTION_MAX_LENGTH,
    errorForms.MAX("Mô tả dịch vụ", AI_SERVICE_DESCRIPTION_MAX_LENGTH),
  );

export const serviceFeeSchema = z
  .number({ error: "Phí dịch vụ không hợp lệ" })
  .int("Phí dịch vụ phải là số nguyên")
  .min(
    AI_SERVICE_FEE_MIN,
    "Phí dịch vụ AI phải từ 10.000 VND trở lên",
  )
  .max(
    AI_SERVICE_FEE_MAX,
    `Phí dịch vụ không được vượt quá ${AI_SERVICE_FEE_MAX.toLocaleString("vi-VN")} VND`,
  );

export const categoryIdSchema = z
  .number({ error: errorForms.FIELD_REQUIRED("Danh mục") })
  .int()
  .positive(errorForms.FIELD_REQUIRED("Danh mục"));

export const skillIdsSchema = z
  .array(z.number().int().positive())
  .min(1, "Vui lòng chọn ít nhất một kỹ năng");

export const imageFileSchema = (required: boolean) =>
  nonEmptyFile(fileSchema("Ảnh dịch vụ", required), "Ảnh dịch vụ")
    .refine(
      (file) =>
        !file ||
        ["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        hasExtension(file, [".jpg", ".jpeg", ".png", ".webp"]),
      "Ảnh dịch vụ phải có định dạng PNG, JPG, JPEG hoặc WEBP",
    )
    .refine(
      (file) => !file || file.size <= 10 * MB,
      "Ảnh dịch vụ phải có dung lượng tối đa 10 MB",
    );

export const videoFileSchema = (required: boolean) =>
  nonEmptyFile(fileSchema("Video giới thiệu", required), "Video giới thiệu")
    .refine(
      (file) =>
        !file ||
        [
          "video/mp4",
          "video/webm",
          "video/quicktime",
          "audio/mpeg",
          "audio/wav",
          "audio/mp4",
        ].includes(file.type) ||
        hasExtension(file, [".mp4", ".webm", ".mov", ".mp3", ".wav", ".m4a"]),
      "Video giới thiệu phải có định dạng MP4, WEBM, MOV, MP3, WAV hoặc M4A",
    )
    .refine(
      (file) => !file || file.size <= 50 * MB,
      "Video giới thiệu phải có dung lượng tối đa 50 MB",
    );

export const documentFileSchema = (required: boolean) =>
  nonEmptyFile(fileSchema("Tệp tài liệu", required), "Tệp tài liệu")
    .refine(
      (file) => !file || hasExtension(file, [".doc", ".docx", ".pdf"]),
      "Tệp tài liệu phải có định dạng DOC, DOCX hoặc PDF",
    )
    .refine(
      (file) => !file || file.size <= 20 * MB,
      "Tệp tài liệu phải có dung lượng tối đa 20 MB",
    );

export const sourceFileSchema = (required: boolean) =>
  nonEmptyFile(fileSchema("Tệp nguồn", required), "Tệp nguồn")
    .refine(
      (file) => !file || hasExtension(file, [".zip", ".rar"]),
      "Tệp nguồn phải có định dạng ZIP hoặc RAR",
    )
    .refine(
      (file) => !file || file.size <= 100 * MB,
      "Tệp nguồn phải có dung lượng tối đa 100 MB",
    );

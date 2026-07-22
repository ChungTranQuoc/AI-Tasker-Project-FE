import { supabase } from "@/configs/supabase";

type UploadFileOptions = {
  bucket: string;
  folder?: string;
  contentType?: string;
  upsert?: boolean;
};

const fallbackId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const getUniqueId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : fallbackId();

const sanitizeFileName = (fileName: string) =>
  fileName
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^a-zA-Z0-9._-]/g, "");

const buildStoragePath = (file: File, folder?: string) => {
  const safeName = sanitizeFileName(file.name) || "file";
  const path = `${Date.now()}-${getUniqueId()}-${safeName}`;

  return folder ? `${folder.replace(/\/+$/g, "")}/${path}` : path;
};

export const uploadFile = async (
  file: File,
  { bucket, folder, contentType, upsert = false }: UploadFileOptions,
) => {
  if (!file) {
    throw new Error("Không có tệp để tải lên");
  }

  const path = buildStoragePath(file, folder);
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert,
    contentType: contentType ?? file.type ?? "application/octet-stream",
  });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);

  return data.publicUrl;
};

export const uploadFiles = async (
  files: Array<File | null | undefined>,
  options: UploadFileOptions,
) => {
  const realFiles = files.filter((file): file is File => file instanceof File);

  if (!realFiles.length) {
    return [];
  }

  return Promise.all(realFiles.map((file) => uploadFile(file, options)));
};

export const assertPdfFile = (file: File, maxSizeMb = 10) => {
  const isPdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const maxBytes = maxSizeMb * 1024 * 1024;

  if (!isPdf) {
    throw new Error("Chứng chỉ phải là tệp PDF");
  }

  if (file.size > maxBytes) {
    throw new Error(`Chứng chỉ PDF phải có dung lượng tối đa ${maxSizeMb} MB`);
  }
};

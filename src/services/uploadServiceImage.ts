import { uploadFile } from "@/utils/uploadFile";

const BUCKET_NAME = "ServiceImages";

export async function uploadServiceImage(file: File) {
  return uploadFile(file, {
    bucket: BUCKET_NAME,
    folder: "ai-services",
  });
}

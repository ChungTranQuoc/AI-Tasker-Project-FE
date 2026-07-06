import { uploadFile } from "@/utils/uploadFile";

const BUCKET_NAME = "ServiceVideos";

export async function uploadServiceVideo(file: File) {
  return uploadFile(file, {
    bucket: BUCKET_NAME,
    folder: "ai-services",
  });
}

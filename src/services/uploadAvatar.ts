import { uploadFile } from "@/utils/uploadFile";

const BUCKET_NAME = "Avatar";

export async function uploadAvatar(file: File) {
  return uploadFile(file, {
    bucket: BUCKET_NAME,
    folder: "avatars",
  });
}

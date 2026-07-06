import { assertPdfFile, uploadFile } from "@/utils/uploadFile";

const BUCKET_NAME = "certificate-expert";

export async function uploadExpertCertificate(file: File) {
  assertPdfFile(file);

  return uploadFile(file, {
    bucket: BUCKET_NAME,
    folder: "expert-certificates",
    contentType: "application/pdf",
  });
}

import { supabase } from "@/configs/supabase";

const CERTIFICATE_BUCKET = "certificate-expert";
const SIGNED_URL_TTL_SECONDS = 5 * 60;

const getCertificateObjectPath = (value: string) => {
  try {
    const url = new URL(value);
    const markers = [
      `/storage/v1/object/public/${CERTIFICATE_BUCKET}/`,
      `/storage/v1/object/sign/${CERTIFICATE_BUCKET}/`,
      `/storage/v1/object/${CERTIFICATE_BUCKET}/`,
    ];
    const marker = markers.find((item) => url.pathname.includes(item));

    if (!marker) return null;

    return decodeURIComponent(url.pathname.split(marker)[1] ?? "");
  } catch {
    return null;
  }
};

const resolveLocalFileUrl = (value: string) => {
  if (/^https?:\/\//i.test(value)) return value;

  const apiBase = String(import.meta.env.VITE_API_URL ?? "").replace(
    /\/api\/?$/,
    "",
  );
  return `${apiBase}${value.startsWith("/") ? "" : "/"}${value}`;
};

export async function resolveExpertCertificateUrl(certificateUrl: string) {
  const trimmedUrl = certificateUrl.trim();
  if (!trimmedUrl) throw new Error("Không tìm thấy tệp chứng chỉ");

  const objectPath = getCertificateObjectPath(trimmedUrl);
  if (objectPath) {
    const { data, error } = await supabase.storage
      .from(CERTIFICATE_BUCKET)
      .createSignedUrl(objectPath, SIGNED_URL_TTL_SECONDS);

    if (!error && data?.signedUrl) {
      return data.signedUrl;
    }
  }

  return resolveLocalFileUrl(trimmedUrl);
}

export async function downloadExpertCertificate(
  certificateUrl: string,
  fileName = "chung-chi-chuyen-gia.pdf",
) {
  const resolvedUrl = await resolveExpertCertificateUrl(certificateUrl);
  const response = await fetch(resolvedUrl);

  if (!response.ok) {
    throw new Error("Không thể tải chứng chỉ");
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}

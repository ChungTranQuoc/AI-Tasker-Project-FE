import { supabase } from "@/lib/supabase";

const BUCKET_NAME =
  import.meta.env.VITE_SUPABASE_SERVICE_VIDEO_BUCKET ?? "ServiceVideos";

export async function uploadServiceVideo(file: File) {
  const fileExt = file.name.split(".").pop() ?? "mp4";
  const uniqueId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const fileName = `ai-services/${Date.now()}-${uniqueId}.${fileExt}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(fileName);

  return data.publicUrl;
}

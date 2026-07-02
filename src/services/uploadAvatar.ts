// Upload avatar lên Supabase Storage.
import { supabase } from "@/lib/supabase";

const BUCKET_NAME = "Avatar";

export async function uploadAvatar(file: File) {
  const fileExt = file.name.split(".").pop(); // Lấy đuôi file như .png hoặc .jpg.
  const fileName = `${Date.now()}.${fileExt}`; // Tạo tên file theo thời gian để tránh trùng.

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file); // Upload file lên bucket Avatar.

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName); //Lấy URL public của file vừa upload.

  return data.publicUrl;
}

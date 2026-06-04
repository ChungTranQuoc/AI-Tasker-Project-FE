// src/services/uploadAvatar.ts
import { supabase } from "@/lib/supabase";

const BUCKET_NAME = "Avatar";

export async function uploadAvatar(file: File) {
  const fileExt = file.name.split(".").pop(); // lấy đuôi file .png or .jpg
  const fileName = `${Date.now()}.${fileExt}`; //Tạo tên file mới theo thời gian để tránh trùng tên

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file); // lấy publicUrl ra

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName); //Lấy URL public của file vừa upload.

  return data.publicUrl;
}

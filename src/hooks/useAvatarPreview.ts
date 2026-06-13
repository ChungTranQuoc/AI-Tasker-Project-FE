import { useEffect, useRef, useState } from "react";

//revokePreviewUrl dùng để xóa blob URL cũ, tránh leak memory khi đổi ảnh nhiều lần.
const revokePreviewUrl = (url: string | null) => {
  if (url?.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
};

//==============custom hook==============
//avatarFile là file thật user chọn từ máy, File này dùng để upload lên Supbase
//avatarPreviewUrl là đường dẫn tạm để hiện thị ảnh preview trên UI


export function useAvatarPreview(initialUrl?: string | null) {
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(
    //> hook useAvatarPreview được gọi lại react lấy state mới nhất bỏ qua bên th cha
    initialUrl ?? null,
  );

  const previewUrlRef = useRef<string | null>(initialUrl ?? null);

  const selectAvatar = (file: File) => {
    revokePreviewUrl(previewUrlRef.current);

    const nextPreviewUrl = URL.createObjectURL(file);
    previewUrlRef.current = nextPreviewUrl; //dùng để nhớ URL mới nhất để xóa/cleanup.

    setAvatarFile(file); //giữ lại file thật khi nao submit mới tính
    setAvatarPreviewUrl(nextPreviewUrl); // lưu link preview tạm thành dạng bob: để hiện lên trên browser

    return nextPreviewUrl;
  };

  const clearAvatar = () => {
    revokePreviewUrl(previewUrlRef.current);
    previewUrlRef.current = null;

    setAvatarFile(null);
    setAvatarPreviewUrl(null);
  };
  // chạy khi th cha mount và unmount thôi
  useEffect(() => {
    return () => {
      revokePreviewUrl(previewUrlRef.current);
    };
  }, []);

  return {
    avatarFile,
    avatarPreviewUrl,
    selectAvatar,
    clearAvatar,
  };
}

import { useEffect, useRef, useState } from "react";

// revokePreviewUrl dùng để xóa blob URL cũ, tránh rò rỉ bộ nhớ khi đổi ảnh nhiều lần.
const revokePreviewUrl = (url: string | null) => {
  if (url?.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
};

//==============hook tùy chỉnh==============
// avatarFile là file thật user chọn từ máy, dùng để upload lên Supabase.
// avatarPreviewUrl là đường dẫn tạm để hiển thị ảnh preview trên UI.


export function useAvatarPreview(initialUrl?: string | null) {
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(
    // Khi hook useAvatarPreview được gọi lại, React lấy state mới nhất từ component cha.
    initialUrl ?? null,
  );

  const previewUrlRef = useRef<string | null>(initialUrl ?? null);

  const selectAvatar = (file: File) => {
    revokePreviewUrl(previewUrlRef.current);

    const nextPreviewUrl = URL.createObjectURL(file);
    previewUrlRef.current = nextPreviewUrl; // Nhớ URL mới nhất để xóa khi cần.

    setAvatarFile(file); // Giữ lại file thật, chỉ upload khi gửi form.
    setAvatarPreviewUrl(nextPreviewUrl); // Lưu link preview tạm dạng blob để hiển thị trên trình duyệt.

    return nextPreviewUrl;
  };

  const clearAvatar = () => {
    revokePreviewUrl(previewUrlRef.current);
    previewUrlRef.current = null;

    setAvatarFile(null);
    setAvatarPreviewUrl(null);
  };
  // Chỉ chạy khi component cha mount và unmount.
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

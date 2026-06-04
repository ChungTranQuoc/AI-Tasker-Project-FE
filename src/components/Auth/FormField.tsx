import { ROUTES } from "@/models/routePath";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ArrowLeft } from "lucide-react";
import ClientRegisterForm from "./ClientRegisterForm";
import ExpertRegisterForm from "./ExpertRegisterForm";
import { uploadAvatar } from "@/services/uploadAvatar";
import { toast } from "react-toastify";


function FormField() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = location.state?.role;

  const isValidRole = role === "CLIENT" || role === "EXPERT";

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  // Lưu URL Supabase sau khi upload thành công — truyền xuống form để gửi BE
  const [uploadedAvatarUrl, setUploadedAvatarUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleRemoveAvatar = () => {
    setAvatarPreview(null);
    setUploadedAvatarUrl(null);
  };

  // Xử lý khi user chọn file ảnh
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; // react lấy file đầu tien user chọn
    if (!file) return; // nếu file rỗng trả null

    // Hiển thị preview ngay lập tức(tạo ảnh preview tạm trên máy)
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl); // sau dòng này re-render
    setUploadedAvatarUrl(null); // reset URL cũ trong lúc chờ upload

    try {
      setIsUploading(true);

      //3 setState nằm trên await nên sẽ gom lại rồi render 1 lần
      // Upload lên Supabase Storage → nhận publicUrl
      const publicUrl = await uploadAvatar(file);
      console.log("[FormField] Avatar uploaded, URL:", publicUrl);
      setUploadedAvatarUrl(publicUrl); // sau khi upload thành công 
      //setstate này và ở dưới finally react sẽ gom cả 2 chạy 1 lần thôi 

      toast.success("Avatar uploaded!");
    } catch (error) {
      console.error("[FormField] Upload failed:", error);
      toast.error("Failed to upload avatar. Please try again.");
      setAvatarPreview(null);
      setUploadedAvatarUrl(null);
    } finally {
      setIsUploading(false);
    }
  };

  useEffect(() => {
    if (!isValidRole) {
      navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.HOME_PAGE}`);
    }
  }, [isValidRole, navigate]);

  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-4">
      <div className="flex h-[calc(100vh-32px)] w-full max-w-[560px] flex-col overflow-hidden rounded-3xl border bg-white px-8 py-4 shadow-sm">
        <button
          type="button"
          onClick={() =>
            navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`)
          }
          className="mb-3 flex shrink-0 items-center gap-2 self-start text-sm text-gray-500 hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to choose role
        </button>

        <div className="flex-1 overflow-y-auto pr-2 mt-7">
          <div className="mb-3 flex flex-col items-center">
            <label className={`cursor-pointer ${isUploading ? "pointer-events-none opacity-60" : ""}`}>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />

              <div className="flex h-30 w-30 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-300 bg-gray-50 text-xs text-gray-500 hover:border-black hover:text-black">
                {/* lần đầu re-render:
                - avatarPreview là null 
                  - isUploading là false nên hiện "Upload" */}
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  isUploading ? "Uploading..." : "Upload"
                )}
              </div>
            </label>

            {avatarPreview ? (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                className="mt-2 text-sm font-medium text-red-500 hover:text-red-700"
              >
                Remove avatar
              </button>
            ) : (
              <p className="mt-2 mb-2 text-xs font-bold uppercase text-gray-600">
                Upload your profile avatar
              </p>
            )}
          </div>

          <p className="mb-3 text-sm font-bold uppercase text-gray-600">
            Register as {role}
          </p>

          <div>
            {role === "CLIENT" ? (
              // lần đầu re-render là avatarUrl = null
              <ClientRegisterForm avatarUrl={uploadedAvatarUrl} />
            ) : (
              <ExpertRegisterForm avatarUrl={uploadedAvatarUrl} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormField;

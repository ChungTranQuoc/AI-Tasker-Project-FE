import { ROUTES } from "@/models/routePath";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ArrowLeft } from "lucide-react";
import ClientRegisterForm from "./ClientRegisterForm";
import ExpertRegisterForm from "./ExpertRegisterForm";
import { uploadAvatar } from "@/services/uploadAvatar";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";

function FormField() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = location.state?.role;
  const isValidRole = role === "CLIENT" || role === "EXPERT";

  const { avatarFile, avatarPreviewUrl, selectAvatar, clearAvatar } =
    useAvatarPreview();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    selectAvatar(file);
    e.target.value = "";
  };

  //funtion props qua cho th con
  const getAvatarUrl = async () => {
    if (!avatarFile) return null;
    return uploadAvatar(avatarFile);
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

        <div className="mt-7 flex-1 overflow-y-auto pr-2">
          <div className="mb-3 flex flex-col items-center">
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />

              <div className="flex h-30 w-30 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-300 bg-gray-50 text-xs text-gray-500 hover:border-black hover:text-black">
                {avatarPreviewUrl ? (
                  <img
                    src={avatarPreviewUrl}
                    alt="Avatar preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  "Upload"
                )}
              </div>
            </label>

            {avatarPreviewUrl ? (
              <button
                type="button"
                onClick={clearAvatar}
                className="mt-2 text-sm font-medium text-red-500 hover:text-red-700"
              >
                Remove avatar
              </button>
            ) : (
              <p className="mb-2 mt-2 text-xs font-bold uppercase text-gray-600">
                Upload your profile avatar
              </p>
            )}
          </div>

          <p className="mb-3 text-sm font-bold uppercase text-gray-600">
            Register as {role}
          </p>

          <div>
            {role === "CLIENT" ? (
              <ClientRegisterForm getAvatarUrl={getAvatarUrl} />
            ) : (
              <ExpertRegisterForm getAvatarUrl={getAvatarUrl} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormField;

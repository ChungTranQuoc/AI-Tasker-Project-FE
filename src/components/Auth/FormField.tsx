import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, X } from "lucide-react";

import ClientRegisterForm from "./ClientRegisterForm";
import ExpertRegisterForm from "./ExpertRegisterForm";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";
import { ROUTES } from "@/models/routePath";
import { uploadAvatar } from "@/services/uploadAvatar";

function FormField() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = location.state?.role;
  const shouldRestoreGoogleDraft = location.state?.fromGoogle === true;
  const isValidRole = role === "CLIENT" || role === "EXPERT";

  const { avatarFile, avatarPreviewUrl, selectAvatar, clearAvatar } =
    useAvatarPreview();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    selectAvatar(file);
    e.target.value = "";
  };

  const getAvatarUrl = async () => {
    if (!avatarFile) return null;
    return uploadAvatar(avatarFile);
  };

  useEffect(() => {
    if (!isValidRole) {
      navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`);
    }
  }, [isValidRole, navigate]);

  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-4">
      <Card className="flex h-[calc(100vh-32px)] w-full max-w-[640px] flex-col overflow-hidden">
        <CardHeader className="shrink-0">
          <Button
            type="button"
            variant="ghost"
            className="mb-2 w-fit gap-2 px-0 text-muted-foreground hover:bg-transparent hover:text-foreground"
            onClick={() =>
              navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`)
            }
          >
            <ArrowLeft className="size-4" />
            Back to choose role
          </Button>

          <div className="flex items-center justify-between gap-4">
            <div>
              <CardTitle>Complete registration</CardTitle>
              <CardDescription>
                Add account details and continue as {role?.toLowerCase()}.
              </CardDescription>
            </div>
            {role && <Badge variant="secondary">{role}</Badge>}
          </div>
        </CardHeader>

        <CardContent
          className={`flex-1 overflow-y-auto px-8 ${
            role === "CLIENT" ? "pb-4" : "pb-8"
          }`}
        >
          <div
            className={`${
              role === "CLIENT" ? "mb-3" : "mb-6"
            } flex flex-col items-center`}
          >
            <Label className="cursor-pointer">
              <Input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />

              <div
                className={`flex items-center justify-center overflow-hidden rounded-full border-2 border-dashed bg-muted text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground ${
                  role === "CLIENT" ? "size-24" : "size-32"
                }`}
              >
                {avatarPreviewUrl ? (
                  <img
                    src={avatarPreviewUrl}
                    alt="Avatar preview"
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="flex items-center gap-2">
                    <Upload className="size-4" />
                    Upload
                  </span>
                )}
              </div>
            </Label>

            {avatarPreviewUrl ? (
              <Button
                type="button"
                variant="ghost"
                className="mt-2 gap-2 text-destructive hover:text-destructive"
                onClick={clearAvatar}
              >
                <X className="size-4" />
                Remove avatar
              </Button>
            ) : (
              <p
                className={`${
                  role === "CLIENT" ? "mt-1" : "mt-2"
                } text-xs font-bold uppercase text-muted-foreground`}
              >
                Change your profile picture
              </p>
            )}
          </div>

          {role === "CLIENT" ? (
            <ClientRegisterForm
              getAvatarUrl={getAvatarUrl}
              restoreGoogleDraft={shouldRestoreGoogleDraft}
            />
          ) : (
            <ExpertRegisterForm
              getAvatarUrl={getAvatarUrl}
              restoreGoogleDraft={shouldRestoreGoogleDraft}
            />
          )}
        </CardContent>
      </Card>
    </section>
  );
}

export default FormField;

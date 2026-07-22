import { useEffect, type ChangeEvent, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, X } from "lucide-react";

import ClientRegisterForm from "./ClientRegisterForm";
import ExpertRegisterForm from "./ExpertRegisterForm";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";
import { ROUTES } from "@/models/routePath";
import { uploadAvatar } from "@/services/uploadAvatar";

type RegisterRole = "CLIENT" | "EXPERT";

type AvatarUploadProps = {
  avatarPreviewUrl: string | null;
  clearAvatar: () => void;
  onAvatarChange: (event: ChangeEvent<HTMLInputElement>) => void;
  role: RegisterRole;
};

function ClientAvatarUpload({
  avatarPreviewUrl,
  clearAvatar,
  onAvatarChange,
}: Omit<AvatarUploadProps, "role">) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Label className="cursor-pointer">
        <Input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onAvatarChange}
        />
          <span className="flex size-20 items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/30 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
          {avatarPreviewUrl ? (
            <img
              src={avatarPreviewUrl}
              alt="Xem trước ảnh đại diện"
              className="size-full object-cover"
            />
          ) : (
            <Camera className="size-6" />
          )}
        </span>
      </Label>

      <span className="text-center text-xs font-medium text-foreground">
        Ảnh đại diện
      </span>

      {avatarPreviewUrl ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 gap-1 text-destructive hover:text-destructive"
          onClick={clearAvatar}
        >
          <X className="size-3.5" />
          Gỡ bỏ
        </Button>
      ) : null}
    </div>
  );
}

function ExpertAvatarUpload({
  avatarPreviewUrl,
  clearAvatar,
  onAvatarChange,
}: Omit<AvatarUploadProps, "role">) {
  return (
    <div className="rounded-md border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-5">
        <Label className="cursor-pointer">
          <Input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onAvatarChange}
          />
        <span className="flex size-20 items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/30 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            {avatarPreviewUrl ? (
              <img
                src={avatarPreviewUrl}
                alt="Xem trước ảnh đại diện"
                className="size-full object-cover"
              />
            ) : (
              <Camera className="size-6" />
            )}
          </span>
        </Label>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-foreground">
            Tải ảnh đại diện lên
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            JPG, PNG hoặc SVG. Tối đa 5 MB.
          </p>
          <Label className="mt-3 inline-flex cursor-pointer text-xs font-semibold text-primary">
            <Input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onAvatarChange}
            />
            Chọn tệp
          </Label>
          {avatarPreviewUrl ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="ml-2 h-7 gap-1 text-destructive hover:text-destructive"
              onClick={clearAvatar}
            >
              <X className="size-3.5" />
              Gỡ bỏ
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function AvatarUpload(props: AvatarUploadProps) {
  if (props.role === "CLIENT") {
    return <ClientAvatarUpload {...props} />;
  }

  return <ExpertAvatarUpload {...props} />;
}

function RegisterHeader({ role }: { role: RegisterRole }) {
  if (role === "CLIENT") {
    return (
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
          Tạo tài khoản khách hàng
        </h1>
        <p className="text-sm text-muted-foreground">
          Bắt đầu tìm kiếm chuyên gia AI hàng đầu ngay hôm nay.
        </p>
      </header>
    );
  }

  return (
    <header className="space-y-2">
      <Badge className="w-fit border-orange-100 bg-orange-50 text-orange-700">
        Đăng ký chuyên gia
      </Badge>
      <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
        Tạo hồ sơ chuyên gia của bạn
      </h1>
      <p className="text-sm text-muted-foreground">
        Tham gia mạng lưới chuyên gia AI hàng đầu cung cấp các giải pháp có giá trị cao.
      </p>
    </header>
  );
}

function FormField() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = location.state?.role as RegisterRole | undefined;
  const isValidRole = role === "CLIENT" || role === "EXPERT";

  const { avatarFile, avatarPreviewUrl, selectAvatar, clearAvatar } =
    useAvatarPreview();

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    selectAvatar(file);
    event.target.value = "";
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

  if (!isValidRole || !role) return null;

  const avatarControl: ReactNode = (
    <AvatarUpload
      role={role}
      avatarPreviewUrl={avatarPreviewUrl}
      clearAvatar={clearAvatar}
      onAvatarChange={handleAvatarChange}
    />
  );

  return (
    <section
      className="w-full max-w-[600px] py-6"
    >
      <div className="space-y-7 rounded-md border border-border/70 bg-white p-5 shadow-sm sm:p-8">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 w-fit gap-2 border-orange-200 bg-orange-50/70 px-3 font-semibold text-orange-700 shadow-sm hover:border-orange-300 hover:bg-orange-100 hover:text-orange-800"
          onClick={() => navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`)}
        >
          <ArrowLeft className="size-4" />
          Quay lại chọn vai trò
        </Button>

        <RegisterHeader role={role} />

        {role === "CLIENT" ? (
          <ClientRegisterForm
            avatarControl={avatarControl}
            getAvatarUrl={getAvatarUrl}
          />
        ) : (
          <ExpertRegisterForm
            avatarControl={avatarControl}
            getAvatarUrl={getAvatarUrl}
          />
        )}
      </div>
    </section>
  );
}

export default FormField;

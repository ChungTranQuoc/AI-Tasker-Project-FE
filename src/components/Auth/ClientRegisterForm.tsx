import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import RegisterGoogleButton from "@/components/Auth/RegisterGoogleButton";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { setAuth } from "@/redux/features/authSlice";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import {
  GOOGLE_REGISTER_PROFILE_KEY,
  googleClientRegisterApi,
  type GoogleClientRegisterRequest,
  type GoogleRegisterProfile,
} from "@/services/googleAuthApi";
import type { AuthenticationResponse } from "@/types/auth";
import { setAuthTokens } from "@/utils/authSession";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";
import {
  clientRegisterValidation,
  type ClientRegisterFormValues,
} from "@/validation/client.register";

type ClientRegisterFormProps = {
  avatarControl?: ReactNode;
  getAvatarUrl?: () => Promise<string | null>;
};

const businessFieldOptions = [
  { value: "AI Solutions", label: "Giải pháp AI" },
  { value: "Healthcare", label: "Y tế" },
  { value: "Finance", label: "Tài chính" },
  { value: "Education", label: "Giáo dục" },
  { value: "Retail", label: "Bán lẻ" },
  { value: "Manufacturing", label: "Sản xuất" },
  { value: "Other", label: "Khác" },
];

const inputClassName =
  "h-10 min-h-10 box-border rounded-md border-input bg-background/70 px-3 text-sm placeholder:text-muted-foreground";
const labelClassName = "text-xs font-bold text-foreground";

function ClientRegisterForm({
  avatarControl,
  getAvatarUrl,
}: ClientRegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const clientRegister = useMutation<
    AuthenticationResponse,
    Error,
    GoogleClientRegisterRequest
  >({
    mutationFn: googleClientRegisterApi,
    onSuccess: (data) => {
      if (!data?.auth?.accessToken || !data.currentUser?.role) {
        toast.error("Phản hồi đăng ký không hợp lệ");
        return;
      }

      setAuthTokens(data.auth.accessToken, data.auth.refreshToken);
      dispatch(setAuth(data.auth));
      dispatch(setCurrentUser(data.currentUser));
      window.sessionStorage.removeItem(GOOGLE_REGISTER_PROFILE_KEY);
      toast.success("Đăng ký thành công");
      navigate(getDashboardRouteForRole(data.currentUser.role));
    },
    onError: (error) => {
      const message = isAxiosError<{ messages?: string }>(error)
        ? error.response?.data?.messages
        : undefined;

      toast.error(message || "Đăng ký thất bại");
    },
  });

  const formRegister = useForm<ClientRegisterFormValues>({
    resolver: zodResolver(clientRegisterValidation),
    mode: "onBlur",
    defaultValues: {
      user: {
        fullName: "",
        username: "",
        password: "",
        phone: "",
        email: "",
        avatarUrl: null,
      },
      companyName: "",
      contactName: "",
      description: "",
      businessField: "",
      address: "",
    },
  });

  const onSubmit = async (data: ClientRegisterFormValues) => {
    try {
      const rawProfile = window.sessionStorage.getItem(
        GOOGLE_REGISTER_PROFILE_KEY,
      );
      const googleProfile = rawProfile
        ? (JSON.parse(rawProfile) as GoogleRegisterProfile)
        : null;

      if (
        !googleProfile?.accessToken ||
        googleProfile.intent !== "register-client"
      ) {
        toast.error("Vui lòng kết nối tài khoản Google trước khi đăng ký.");
        return;
      }

      setIsUploadingAvatar(true);
      const avatarUrl = getAvatarUrl ? await getAvatarUrl() : null;

      const request: GoogleClientRegisterRequest = {
        accessToken: googleProfile.accessToken,
        username: data.user.username,
        password: data.user.password,
        fullName: data.user.fullName,
        phone: data.user.phone,
        avatarUrl,
        companyName: data.companyName,
        businessField: data.businessField,
        address: data.address,
        contactName: data.contactName,
        description: data.description,
      };

      clientRegister.mutate(request);
    } catch {
      toast.error("Tải ảnh đại diện lên thất bại. Vui lòng thử lại.");
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  return (
    <form
      onSubmit={formRegister.handleSubmit(onSubmit)}
      autoComplete="off"
      className="space-y-7"
    >
      <section className="rounded-md border bg-card p-7 shadow-sm">
        <div className="grid gap-6 sm:grid-cols-[88px_minmax(0,1fr)]">
          <div className="flex justify-center sm:justify-start">
            {avatarControl}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Controller
              name="user.fullName"
              control={formRegister.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className={labelClassName}>Họ và tên</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ví dụ: Nguyễn Văn An"
                    className={inputClassName}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="user.username"
              control={formRegister.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className={labelClassName}>Tên người dùng</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="one-time-code"
                    aria-invalid={fieldState.invalid}
                    placeholder="nguyen_van_an"
                    className={inputClassName}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="user.password"
              control={formRegister.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className={labelClassName}>Mật khẩu</FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Tối thiểu 8 ký tự"
                      className={`${inputClassName} pr-10`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                      <span className="sr-only">
                        Ẩn hoặc hiện mật khẩu
                      </span>
                    </Button>
                  </div>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="user.phone"
              control={formRegister.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className={labelClassName}>Số điện thoại</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    placeholder="0912345678"
                    className={inputClassName}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </div>
      </section>

      <section className="rounded-md border bg-card p-7 shadow-sm">
        <div className="grid gap-5 sm:grid-cols-2">
          <Controller
            name="companyName"
            control={formRegister.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className={labelClassName}>Tên công ty</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  placeholder="Công ty Giải pháp AI"
                  className={inputClassName}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="contactName"
            control={formRegister.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className={labelClassName}>Tên người liên hệ</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  placeholder="Tên người phụ trách dự án"
                  className={inputClassName}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="businessField"
            control={formRegister.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className={labelClassName}>Lĩnh vực kinh doanh</FieldLabel>
                <Select value={field.value || undefined} onValueChange={field.onChange}>
                  <SelectTrigger
                    aria-invalid={fieldState.invalid}
                    className={`${inputClassName} w-full data-[size=default]:h-10`}
                  >
                    <SelectValue placeholder="Chọn ngành nghề" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessFieldOptions.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="address"
            control={formRegister.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className={labelClassName}>Địa chỉ</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  placeholder="Đường, thành phố, quốc gia"
                  className={inputClassName}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="description"
            control={formRegister.control}
            render={({ field, fieldState }) => (
              <Field className="sm:col-span-2" data-invalid={fieldState.invalid}>
                <FieldLabel className={labelClassName}>Mô tả</FieldLabel>
                <Textarea
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Mô tả ngắn gọn sứ mệnh của công ty và nhu cầu về AI..."
                  className="min-h-24 resize-none rounded-md border-input bg-background/70 px-3 py-3 text-sm placeholder:text-muted-foreground"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>
      </section>

      <Controller
        name="user.email"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <RegisterGoogleButton
              intent="register-client"
              connected={Boolean(field.value)}
              onProfile={(profile) => {
                window.sessionStorage.setItem(
                  GOOGLE_REGISTER_PROFILE_KEY,
                  JSON.stringify(profile),
                );
                formRegister.setValue("user.email", profile.email, {
                  shouldDirty: true,
                  shouldValidate: true,
                });
                if (profile.fullName && !formRegister.getValues("user.fullName")) {
                  formRegister.setValue("user.fullName", profile.fullName);
                }
              }}
            />
            {field.value ? (
              <p className="text-center text-xs text-muted-foreground">
                Đã kết nối với tài khoản {field.value}
              </p>
            ) : null}
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type="submit"
        disabled={isUploadingAvatar || clientRegister.isPending}
        className="h-12 w-full rounded-md text-base font-bold shadow-lg shadow-primary/20"
      >
        {isUploadingAvatar || clientRegister.isPending
          ? "Đang đăng ký..."
          : "Đăng ký"}
      </Button>

      <p className="text-center text-[11px] text-muted-foreground">
        Khi đăng ký, bạn đồng ý với{" "}
        <a className="font-semibold text-primary" href="/about">
          Điều khoản dịch vụ
        </a>{" "}
        và{" "}
        <a className="font-semibold text-primary" href="/about">
          Chính sách quyền riêng tư
        </a>
        .
      </p>
    </form>
  );
}

export default ClientRegisterForm;

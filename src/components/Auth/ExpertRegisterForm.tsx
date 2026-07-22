import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Eye, EyeOff, FileText, UploadCloud, X } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import CategorySelect from "@/components/CategorySelect";
import RegisterGoogleButton from "@/components/Auth/RegisterGoogleButton";
import SkillSelect from "@/components/SkillSelect";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { setAuth } from "@/redux/features/authSlice";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import {
  GOOGLE_REGISTER_PROFILE_KEY,
  googleExpertRegisterApi,
  type GoogleExpertRegisterRequest,
  type GoogleRegisterProfile,
} from "@/services/googleAuthApi";
import { uploadExpertCertificate } from "@/services/uploadExpertCertificate";
import type { AuthenticationResponse } from "@/types/auth";
import { setAuthTokens } from "@/utils/authSession";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";
import {
  expertRegisterValidation,
  type ExpertRegisterFormValues,
} from "@/validation/expert.register";

type ExpertRegisterFormProps = {
  avatarControl?: ReactNode;
  getAvatarUrl?: () => Promise<string | null>;
};

const inputClassName =
  "h-10 rounded-md border-input bg-background/70 px-3 text-sm placeholder:text-muted-foreground";
const labelClassName = "text-xs font-bold text-foreground";

const getErrorMessage = (error: Error) => {
  if (!isAxiosError<{ messages?: string; result?: string[] }>(error)) {
    return "Đăng ký thất bại";
  }

  const { messages, result } = error.response?.data ?? {};

  if (Array.isArray(result) && result.length > 0) {
    return result.join(", ");
  }

  return messages || "Đăng ký thất bại";
};

function ExpertRegisterForm({
  avatarControl,
  getAvatarUrl,
}: ExpertRegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmittingFiles, setIsSubmittingFiles] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const expertRegister = useMutation<
    AuthenticationResponse,
    Error,
    GoogleExpertRegisterRequest
  >({
    mutationFn: googleExpertRegisterApi,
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
      toast.error(getErrorMessage(error));
    },
  });

  const formRegister = useForm<ExpertRegisterFormValues>({
    resolver: zodResolver(expertRegisterValidation),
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
      selectedCategoryId: 0,
      bio: "",
      selectedSkillIds: [],
      yearsOfExperience: 0,
      certificateFile: null,
    },
  });

  const onSubmit = async (data: ExpertRegisterFormValues) => {
    try {
      const rawProfile = window.sessionStorage.getItem(
        GOOGLE_REGISTER_PROFILE_KEY,
      );
      const googleProfile = rawProfile
        ? (JSON.parse(rawProfile) as GoogleRegisterProfile)
        : null;

      if (
        !googleProfile?.accessToken ||
        googleProfile.intent !== "register-expert"
      ) {
        toast.error("Vui lòng kết nối tài khoản Google trước khi đăng ký.");
        return;
      }

      if (!data.certificateFile) {
        toast.error("Vui lòng tải lên chứng chỉ dạng PDF.");
        return;
      }

      setIsSubmittingFiles(true);
      const [avatarUrl, certificateUrl] = await Promise.all([
        getAvatarUrl ? getAvatarUrl() : Promise.resolve(null),
        uploadExpertCertificate(data.certificateFile),
      ]);

      const request: GoogleExpertRegisterRequest = {
        accessToken: googleProfile.accessToken,
        username: data.user.username,
        password: data.user.password,
        fullName: data.user.fullName,
        phone: data.user.phone,
        avatarUrl,
        categoryId: data.selectedCategoryId,
        bio: data.bio,
        skillIds: data.selectedSkillIds,
        yearOfExperience: data.yearsOfExperience,
        certificateUrl,
      };

      await expertRegister.mutateAsync(request);
    } catch (error) {
      if (!isAxiosError(error)) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Tải chứng chỉ lên thất bại. Vui lòng thử lại.",
        );
      }
    } finally {
      setIsSubmittingFiles(false);
    }
  };

  return (
    <form
      onSubmit={formRegister.handleSubmit(onSubmit)}
      autoComplete="off"
      className="space-y-5"
    >
      {avatarControl}

      <div className="grid gap-4 sm:grid-cols-2">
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
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className={inputClassName}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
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
                placeholder="@ minh_anh_ai"
                className={inputClassName}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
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
                  <span className="sr-only">Ẩn hoặc hiện mật khẩu</span>
                </Button>
              </div>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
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
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <CategorySelect<ExpertRegisterFormValues>
        control={formRegister.control}
        name="selectedCategoryId"
        label="Danh mục"
        placeholder="Chọn chuyên môn của bạn"
        triggerClassName="h-10 rounded-md bg-background/70"
      />

      <Controller
        name="bio"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className={labelClassName}>Giới thiệu</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              placeholder="Mô tả ngắn gọn chuyên môn và giá trị bạn mang lại cho dự án..."
              className="min-h-28 resize-none rounded-md border-input bg-background/70 px-3 py-3 text-sm placeholder:text-muted-foreground"
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <SkillSelect<ExpertRegisterFormValues>
          control={formRegister.control}
          name="selectedSkillIds"
          label="Kỹ năng cần thiết"
          placeholder="Nhập và nhấn Enter"
          triggerClassName="min-h-10 rounded-md bg-background/70"
        />

        <Controller
          name="yearsOfExperience"
          control={formRegister.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className={labelClassName}>
                Số năm kinh nghiệm
              </FieldLabel>
              <Input
                {...field}
                type="number"
                onChange={(event) => {
                  field.onChange(
                    event.target.value === "" ? 0 : event.target.valueAsNumber,
                  );
                }}
                value={field.value === 0 ? "" : field.value}
                aria-invalid={fieldState.invalid}
                placeholder="Ví dụ: 5"
                className={inputClassName}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <Controller
        name="certificateFile"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className={labelClassName}>Chứng chỉ PDF</FieldLabel>
            <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-background/40 px-4 py-6 text-center transition-colors hover:border-primary hover:bg-primary/5">
              <Input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  field.onChange(file);
                  event.target.value = "";
                }}
              />
              <UploadCloud className="size-7 text-muted-foreground" />
              <span className="text-sm font-bold text-foreground">
                {field.value ? "Thay đổi chứng chỉ PDF" : "Thả chứng chỉ của bạn vào đây"}
              </span>
              <span className="text-xs text-muted-foreground">
                hoặc <span className="font-semibold text-primary">chọn tệp</span>
              </span>
            </label>

            {field.value ? (
              <div className="flex items-center justify-between gap-3 rounded-md border bg-card px-3 py-2 text-sm">
                <div className="flex min-w-0 items-center gap-2">
                  <FileText className="size-4 shrink-0 text-primary" />
                  <span className="truncate">{field.value.name}</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => field.onChange(null)}
                >
                  <X className="size-4" />
                  <span className="sr-only">Gỡ chứng chỉ</span>
                </Button>
              </div>
            ) : null}

            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        name="user.email"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <RegisterGoogleButton
              intent="register-expert"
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
        disabled={isSubmittingFiles || expertRegister.isPending}
        className="h-11 w-full rounded-md text-sm font-bold shadow-lg shadow-primary/20"
      >
        {isSubmittingFiles || expertRegister.isPending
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

export default ExpertRegisterForm;

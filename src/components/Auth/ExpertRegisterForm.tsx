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
    return "Register failed";
  }

  const { messages, result } = error.response?.data ?? {};

  if (Array.isArray(result) && result.length > 0) {
    return result.join(", ");
  }

  return messages || "Register failed";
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
        toast.error("Register response is invalid");
        return;
      }

      setAuthTokens(data.auth.accessToken, data.auth.refreshToken);
      dispatch(setAuth(data.auth));
      dispatch(setCurrentUser(data.currentUser));
      window.sessionStorage.removeItem(GOOGLE_REGISTER_PROFILE_KEY);
      toast.success("Register Success");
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
        toast.error("Please connect your Google account before registering.");
        return;
      }

      if (!data.certificateFile) {
        toast.error("Please upload your certificate PDF.");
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
            : "Failed to upload certificate. Please try again.",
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
              <FieldLabel className={labelClassName}>Full Name</FieldLabel>
              <Input
                {...field}
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                placeholder="e.g. Julian Anderson"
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
              <FieldLabel className={labelClassName}>Username</FieldLabel>
              <Input
                {...field}
                autoComplete="one-time-code"
                aria-invalid={fieldState.invalid}
                placeholder="@ julian_ai"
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
              <FieldLabel className={labelClassName}>Password</FieldLabel>
              <div className="relative">
                <Input
                  {...field}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Min. 8 characters"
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
                  <span className="sr-only">Toggle password visibility</span>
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
              <FieldLabel className={labelClassName}>Phone</FieldLabel>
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
        label="Category"
        placeholder="Select your specialization"
        triggerClassName="h-10 rounded-md bg-background/70"
      />

      <Controller
        name="bio"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className={labelClassName}>Bio</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              placeholder="Briefly describe your expertise and the value you bring to projects..."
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
          label="Required skills"
          placeholder="Type and press Enter"
          triggerClassName="min-h-10 rounded-md bg-background/70"
        />

        <Controller
          name="yearsOfExperience"
          control={formRegister.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className={labelClassName}>
                Years Of Experience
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
                placeholder="e.g. 5"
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
            <FieldLabel className={labelClassName}>Certificate PDF</FieldLabel>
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
                {field.value ? "Change certificate PDF" : "Drop your certificate here"}
              </span>
              <span className="text-xs text-muted-foreground">
                or <span className="font-semibold text-primary">browse files</span>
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
                  <span className="sr-only">Remove certificate</span>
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
                Connected as {field.value}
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
          ? "Registering..."
          : "Register"}
      </Button>

      <p className="text-center text-[11px] text-muted-foreground">
        By registering, you agree to our{" "}
        <a className="font-semibold text-primary" href="/about">
          Terms of Service
        </a>{" "}
        and{" "}
        <a className="font-semibold text-primary" href="/about">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}

export default ExpertRegisterForm;

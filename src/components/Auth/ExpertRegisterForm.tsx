import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Eye, EyeOff, FileText, Upload, X } from "lucide-react";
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
  GOOGLE_EXPERT_REGISTER_DRAFT_KEY,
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
  getAvatarUrl?: () => Promise<string | null>;
  restoreGoogleDraft?: boolean;
};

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
  getAvatarUrl,
  restoreGoogleDraft = false,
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
      window.sessionStorage.removeItem(GOOGLE_EXPERT_REGISTER_DRAFT_KEY);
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

  useEffect(() => {
    if (!restoreGoogleDraft) {
      window.sessionStorage.removeItem(GOOGLE_EXPERT_REGISTER_DRAFT_KEY);
      window.sessionStorage.removeItem(GOOGLE_REGISTER_PROFILE_KEY);
      return;
    }

    const rawDraft = window.sessionStorage.getItem(
      GOOGLE_EXPERT_REGISTER_DRAFT_KEY,
    );

    if (rawDraft) {
      try {
        const draft = JSON.parse(rawDraft) as ExpertRegisterFormValues;
        formRegister.reset(draft);
      } catch {
        window.sessionStorage.removeItem(GOOGLE_EXPERT_REGISTER_DRAFT_KEY);
      }
    }

    const rawProfile = window.sessionStorage.getItem(
      GOOGLE_REGISTER_PROFILE_KEY,
    );

    if (!rawProfile) return;

    try {
      const profile = JSON.parse(rawProfile) as GoogleRegisterProfile;

      if (profile.intent !== "register-expert") return;

      formRegister.setValue("user.email", profile.email, {
        shouldDirty: true,
        shouldValidate: true,
      });

      if (profile.fullName && !formRegister.getValues("user.fullName")) {
        formRegister.setValue("user.fullName", profile.fullName);
      }
    } catch {
      window.sessionStorage.removeItem(GOOGLE_REGISTER_PROFILE_KEY);
    }
  }, [formRegister, restoreGoogleDraft]);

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
      className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2"
    >
      <Controller
        name="user.fullName"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Full Name</FieldLabel>
            <Input
              {...field}
              autoComplete="off"
              aria-invalid={fieldState.invalid}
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
            <FieldLabel>Username</FieldLabel>
            <Input
              {...field}
              autoComplete="one-time-code"
              aria-invalid={fieldState.invalid}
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
            <FieldLabel>Password</FieldLabel>
            <div className="relative">
              <Input
                {...field}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-1 top-1/2 -translate-y-1/2"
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
            <FieldLabel>Phone</FieldLabel>
            <Input
              {...field}
              autoComplete="off"
              aria-invalid={fieldState.invalid}
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="user.email"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
            <FieldLabel>Google Email</FieldLabel>
            <div className="flex items-center gap-3">
              <RegisterGoogleButton
                intent="register-expert"
                connected={Boolean(field.value)}
                beforeRedirect={() => {
                  const draft = {
                    ...formRegister.getValues(),
                    certificateFile: null,
                  };
                  window.sessionStorage.setItem(
                    GOOGLE_EXPERT_REGISTER_DRAFT_KEY,
                    JSON.stringify(draft),
                  );
                }}
              />
              <span className="whitespace-nowrap text-base font-medium text-foreground">
                {field.value || "Connect Google account"}
              </span>
            </div>
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="sm:col-span-2">
        <CategorySelect<ExpertRegisterFormValues>
          control={formRegister.control}
          name="selectedCategoryId"
        />
      </div>

      <Controller
        name="bio"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field className="sm:col-span-2" data-invalid={fieldState.invalid}>
            <FieldLabel>Bio</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              className="min-h-24 resize-none"
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="sm:col-span-2">
        <SkillSelect<ExpertRegisterFormValues>
          control={formRegister.control}
          name="selectedSkillIds"
        />
      </div>

      <Controller
        name="yearsOfExperience"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Years Of Experience</FieldLabel>
            <Input
              {...field}
              type="number"
              onChange={(e) => {
                field.onChange(
                  e.target.value === "" ? 0 : e.target.valueAsNumber,
                );
              }}
              value={field.value === 0 ? "" : field.value}
              aria-invalid={fieldState.invalid}
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="certificateFile"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field className="sm:col-span-2" data-invalid={fieldState.invalid}>
            <FieldLabel>Certificate PDF</FieldLabel>
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed bg-muted/35 px-4 py-5 text-center transition-colors hover:border-primary hover:bg-primary/5">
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
              <Upload className="size-5 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {field.value ? "Change certificate PDF" : "Upload certificate PDF"}
              </span>
              <span className="text-xs text-muted-foreground">
                PDF only, maximum 10MB.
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

      <Button
        type="submit"
        disabled={isSubmittingFiles || expertRegister.isPending}
        className="mt-2 h-10 sm:col-span-2"
      >
        {isSubmittingFiles || expertRegister.isPending
          ? "Registering..."
          : "Register"}
      </Button>
    </form>
  );
}

export default ExpertRegisterForm;

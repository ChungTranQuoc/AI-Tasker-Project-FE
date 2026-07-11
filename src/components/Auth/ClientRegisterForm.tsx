import { useEffect, useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { setAuth } from "@/redux/features/authSlice";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import {
  GOOGLE_CLIENT_REGISTER_DRAFT_KEY,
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
  getAvatarUrl?: () => Promise<string | null>;
  restoreGoogleDraft?: boolean;
};

function ClientRegisterForm({
  getAvatarUrl,
  restoreGoogleDraft = false,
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
        toast.error("Register response is invalid");
        return;
      }

      setAuthTokens(data.auth.accessToken, data.auth.refreshToken);
      dispatch(setAuth(data.auth));
      dispatch(setCurrentUser(data.currentUser));
      window.sessionStorage.removeItem(GOOGLE_REGISTER_PROFILE_KEY);
      window.sessionStorage.removeItem(GOOGLE_CLIENT_REGISTER_DRAFT_KEY);
      toast.success("Register Success");
      navigate(getDashboardRouteForRole(data.currentUser.role));
    },
    onError: (error) => {
      const message = isAxiosError<{ messages?: string }>(error)
        ? error.response?.data?.messages
        : undefined;

      toast.error(message || "Register failed");
    },
  });

  const formRegister = useForm<ClientRegisterFormValues>({
    resolver: zodResolver(clientRegisterValidation),
    mode: "onBlur", // Bắt lỗi ngay sau khi rời field.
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

  useEffect(() => {
    if (!restoreGoogleDraft) {
      window.sessionStorage.removeItem(GOOGLE_CLIENT_REGISTER_DRAFT_KEY);
      window.sessionStorage.removeItem(GOOGLE_REGISTER_PROFILE_KEY);
      return;
    }

    const rawDraft = window.sessionStorage.getItem(
      GOOGLE_CLIENT_REGISTER_DRAFT_KEY,
    );

    if (rawDraft) {
      try {
        formRegister.reset(JSON.parse(rawDraft) as ClientRegisterFormValues);
      } catch {
        window.sessionStorage.removeItem(GOOGLE_CLIENT_REGISTER_DRAFT_KEY);
      }
    }

    const rawProfile = window.sessionStorage.getItem(
      GOOGLE_REGISTER_PROFILE_KEY,
    );

    if (!rawProfile) return;

    try {
      const profile = JSON.parse(rawProfile) as GoogleRegisterProfile;

      if (profile.intent !== "register-client") return;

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
        toast.error("Please connect your Google account before registering.");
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
      toast.error("Failed to upload avatar. Please try again.");
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  return (
    <form
      onSubmit={formRegister.handleSubmit(onSubmit)}
      autoComplete="off"
      className="grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2"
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
              aria-invalid={fieldState.invalid} // Báo lỗi cho controller.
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
              aria-invalid={fieldState.invalid} // Báo lỗi cho controller.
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
                intent="register-client"
                connected={Boolean(field.value)}
                beforeRedirect={() => {
                  window.sessionStorage.setItem(
                    GOOGLE_CLIENT_REGISTER_DRAFT_KEY,
                    JSON.stringify(formRegister.getValues()),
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

      <Controller
        name="companyName"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Company Name</FieldLabel>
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
        name="contactName"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Contact Name</FieldLabel>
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
        name="businessField"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Business Field</FieldLabel>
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
        name="address"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field className="sm:col-span-2" data-invalid={fieldState.invalid}>
            <FieldLabel>Address</FieldLabel>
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
        name="description"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <Field className="sm:col-span-2" data-invalid={fieldState.invalid}>
            <FieldLabel>Description</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              className="min-h-20 resize-none"
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type="submit"
        disabled={isUploadingAvatar || clientRegister.isPending}
        className="mt-1 h-10 sm:col-span-2"
      >
        {isUploadingAvatar || clientRegister.isPending
          ? "Registering..."
          : "Register"}
      </Button>
    </form>
  );
}

export default ClientRegisterForm;

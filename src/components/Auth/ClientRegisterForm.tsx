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
  "AI Solutions",
  "Healthcare",
  "Finance",
  "Education",
  "Retail",
  "Manufacturing",
  "Other",
];

const inputClassName =
  "h-10 rounded-md border-input bg-background/70 px-3 text-sm placeholder:text-muted-foreground";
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
      const message = isAxiosError<{ messages?: string }>(error)
        ? error.response?.data?.messages
        : undefined;

      toast.error(message || "Register failed");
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
                  <FieldLabel className={labelClassName}>Full Name</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. Alexander Pierce"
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
                  <FieldLabel className={labelClassName}>Username</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="one-time-code"
                    aria-invalid={fieldState.invalid}
                    placeholder="alex_pierce"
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
                  <FieldLabel className={labelClassName}>Password</FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Minimum 8 characters"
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
                        Toggle password visibility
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
                  <FieldLabel className={labelClassName}>Phone</FieldLabel>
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
                <FieldLabel className={labelClassName}>Company Name</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  placeholder="AI Solutions Inc."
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
                <FieldLabel className={labelClassName}>Contact Name</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  placeholder="Project Lead Name"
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
                <FieldLabel className={labelClassName}>Business Field</FieldLabel>
                <Select value={field.value || undefined} onValueChange={field.onChange}>
                  <SelectTrigger
                    aria-invalid={fieldState.invalid}
                    className={`${inputClassName} w-full`}
                  >
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessFieldOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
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
                <FieldLabel className={labelClassName}>Address</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  placeholder="Street, City, Country"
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
                <FieldLabel className={labelClassName}>Description</FieldLabel>
                <Textarea
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Briefly describe your company's mission and AI needs..."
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
                Connected as {field.value}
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

export default ClientRegisterForm;

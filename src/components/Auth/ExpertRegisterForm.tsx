import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Eye, EyeOff, FileText, Upload, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import CategorySelect from "@/components/CategorySelect";
import SkillSelect from "@/components/SkillSelect";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ExpertProfile } from "@/models/expertProfile";
import { ROUTES } from "@/models/routePath";
import { expertRegisterApi } from "@/services/expertApi";
import { uploadExpertCertificate } from "@/services/uploadExpertCertificate";
import type { ExpertRegisterRequest } from "@/types/expert.type";
import {
  expertRegisterValidation,
  type ExpertRegisterFormValues,
} from "@/validation/expert.register";

type ExpertRegisterFormProps = {
  getAvatarUrl?: () => Promise<string | null>;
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

function ExpertRegisterForm({ getAvatarUrl }: ExpertRegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmittingFiles, setIsSubmittingFiles] = useState(false);
  const navigate = useNavigate();

  const expertRegister = useMutation<
    ExpertProfile,
    Error,
    ExpertRegisterRequest
  >({
    mutationFn: expertRegisterApi,
    onSuccess: () => {
      toast.success("Register Success");
      navigate(ROUTES.HOME_PAGE);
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
      if (!data.certificateFile) {
        toast.error("Please upload your certificate PDF.");
        return;
      }

      setIsSubmittingFiles(true);
      const [avatarUrl, certificateUrl] = await Promise.all([
        getAvatarUrl ? getAvatarUrl() : Promise.resolve(null),
        uploadExpertCertificate(data.certificateFile),
      ]);

      const request: ExpertRegisterRequest = {
        username: data.user.username,
        password: data.user.password,
        email: data.user.email,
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
              placeholder="Le Minh Quang"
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
              placeholder="leminhquang"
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
                placeholder="At least 8 characters"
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
              placeholder="0947750802"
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
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Email</FieldLabel>
            <Input
              {...field}
              type="email"
              placeholder="expert@gmail.com"
              aria-invalid={fieldState.invalid}
            />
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
              placeholder="Introduce yourself..."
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
              placeholder="0"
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

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ClientProfile } from "@/models/clientProfile";
import { ROUTES } from "@/models/routePath";
import { clientRegisterApi } from "@/services/clientApi";
import type { ClientRegisterRequest } from "@/types/client.type";
import {
  clientRegisterValidation,
  type ClientRegisterFormValues,
} from "@/validation/client.register";

type ClientRegisterFormProps = {
  getAvatarUrl?: () => Promise<string | null>;
};

function ClientRegisterForm({ getAvatarUrl }: ClientRegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const navigate = useNavigate();

  const clientRegister = useMutation<
    ClientProfile,
    Error,
    ClientRegisterRequest
  >({
    mutationFn: clientRegisterApi,
    onSuccess: () => {
      toast.success("Register Success");
      navigate(ROUTES.HOME_PAGE);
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

  const onSubmit = async (data: ClientRegisterFormValues) => {
    try {
      setIsUploadingAvatar(true);
      const avatarUrl = getAvatarUrl ? await getAvatarUrl() : null;

      const request: ClientRegisterRequest = {
        username: data.user.username,
        password: data.user.password,
        email: data.user.email,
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
              placeholder="quanglm"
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
              placeholder="client@gmail.com"
              aria-invalid={fieldState.invalid}
            />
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
              placeholder="AITasker Company"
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
              placeholder="Mr. Quang"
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
              placeholder="Technology, Education..."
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
              placeholder="Ho Chi Minh City"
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
              placeholder="Describe your company..."
              aria-invalid={fieldState.invalid}
              className="min-h-24 resize-none"
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type="submit"
        disabled={isUploadingAvatar || clientRegister.isPending}
        className="mt-2 h-10 sm:col-span-2"
      >
        {isUploadingAvatar || clientRegister.isPending
          ? "Registering..."
          : "Register"}
      </Button>
    </form>
  );
}

export default ClientRegisterForm;

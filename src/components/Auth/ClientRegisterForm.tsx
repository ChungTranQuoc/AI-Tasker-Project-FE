import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
  clientRegisterValidation,
  type ClientRegisterFormValues,
} from "@/validation/client.register";
import { useMutation } from "@tanstack/react-query";
import type { clientProfile } from "@/models/clientProfile";

import { clientRegisterApi } from "@/services/clientApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { ClientRegisterRequest } from "@/types/client.type";
import { ROUTES } from "@/models/routePath";
import { isAxiosError } from "axios";

type ClientRegisterFormProps = {
  getAvatarUrl?: () => Promise<string | null>;
};

function ClientRegisterForm({ getAvatarUrl }: ClientRegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const navigate = useNavigate();

  const clientRegister = useMutation<
    clientProfile,
    Error,
    ClientRegisterRequest
  >({
    mutationFn: clientRegisterApi,
    onSuccess: (data) => {
      console.log("Login success full", data);
      toast.success("Login Success");
      navigate(ROUTES.HOME_PAGE);
    },
    onError: (error) => {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;

      toast.error(message || "Login failed");
    },
  });

  const onSubmit = async (data: ClientRegisterFormValues) => {
    try {
      setIsUploadingAvatar(true);

        //       getAvatarUrl ? 
        // -> có function không?
        // -> có
        // -> await getAvatarUrl()
        // -> chạy hàm ở FormField
        // -> nếu avatarFile null thì return null
        // -> nếu có avatarFile thì uploadAvatar(avatarFile)
        // -> trả về publicUrl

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

  const inputClass =
    "h-10 w-full rounded-xl border px-4 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <form
      onSubmit={formRegister.handleSubmit(onSubmit, (errors) => {
        console.log("Form validation errors:", errors);
      })}
      className="grid grid-cols-2 gap-x-5 gap-y-2.5"
    >
      <Controller
        name="user.fullName"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">
              Full Name
            </Label>
            <Input
              {...field}
              className={inputClass}
              placeholder="Le Minh Quang"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="user.username"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">Username</Label>
            <Input {...field} className={inputClass} placeholder="quanglm" />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="user.password"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">Password</Label>

            <div className="relative">
              <Input
                {...field}
                type={showPassword ? "text" : "password"}
                className={`${inputClass} pr-12`}
                placeholder="At least 8 characters"
              />

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-gray-500 hover:text-black"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </Button>
            </div>

            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="user.phone"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">Phone</Label>
            <Input {...field} className={inputClass} placeholder="0947750802" />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="user.email"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">Email</Label>
            <Input
              {...field}
              type="email"
              className={inputClass}
              placeholder="client@gmail.com"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="companyName"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">
              Company Name
            </Label>
            <Input
              {...field}
              className={inputClass}
              placeholder="AITasker Company"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="contactName"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">
              Contact Name
            </Label>
            <Input {...field} className={inputClass} placeholder="Mr. Quang" />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="businessField"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">
              Business Field
            </Label>
            <Input
              {...field}
              className={inputClass}
              placeholder="Technology, Education..."
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="address"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          // chiếm 2 cột
          <div className="col-span-2"> 
            <Label className="mb-1 block text-xs font-semibold">Address</Label>
            <Input
              {...field}
              className={inputClass}
              placeholder="Ho Chi Minh City"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="description"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div className="col-span-2">
            <Label className="mb-1 block text-xs font-semibold">
              Description
            </Label>
            <Textarea
              {...field}
              className="min-h-16 w-full resize-none rounded-xl border px-4 py-15 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0"
              placeholder="Describe your company..."
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />
      <Button
        type="submit"
        disabled={isUploadingAvatar || clientRegister.isPending}
        className="col-span-2 mt-3 h-10 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300"
      >
        {isUploadingAvatar || clientRegister.isPending
          ? "Registering..."
          : "Register"}
      </Button>
    </form>
  );
}

export default ClientRegisterForm;

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
  expertRegisterValidation,
  type ExpertRegisterFormValues,
} from "@/validation/expert.register";

import { useMutation } from "@tanstack/react-query";
import type { ExpertProfile } from "@/models/expertProfile";
import { expertRegisterApi } from "@/services/expertApi";
import type { ExpertRegisterRequest } from "@/types/expert.type";

import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/models/routePath";
import { isAxiosError } from "axios";

type ExpertRegisterFormProps = {
  getAvatarUrl?: () => Promise<string | null>;
};

function ExpertRegisterForm({ getAvatarUrl }: ExpertRegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const navigate = useNavigate();

  const expertRegister = useMutation<
    ExpertProfile,
    Error,
    ExpertRegisterRequest
  >({
    mutationFn: expertRegisterApi,
    onSuccess: (data) => {
      console.log("Expert register success", data);
      toast.success("Register Success");
      navigate(ROUTES.HOME_PAGE);
    },
    onError: (error) => {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;

      toast.error(message || "Register failed");
    },
  });

  const onSubmit = async (data: ExpertRegisterFormValues) => {
    try {
      setIsUploadingAvatar(true);
      const avatarUrl = getAvatarUrl ? await getAvatarUrl() : null;

      const request: ExpertRegisterRequest = {
        username: data.user.username,
        password: data.user.password,
        email: data.user.email,
        fullName: data.user.fullName,
        phone: data.user.phone,
        avatarUrl,

        category: data.category,
        bio: data.bio,
        skills: data.skills,
        yearsOfExperience: data.yearsOfExperience,
        portfolioUrl: data.portfolioUrl || "",
      };

      expertRegister.mutate(request);
    } catch {
      toast.error("Failed to upload avatar. Please try again.");
    } finally {
      setIsUploadingAvatar(false);
    }
  };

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
      category: "",
      bio: "",
      skills: "",
      yearsOfExperience: 0,
      portfolioUrl: null,
    },
  });

  const inputClass =
    "h-10 w-full rounded-xl border px-4 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <form
      onSubmit={formRegister.handleSubmit(onSubmit, (errors) => {
        console.log("Expert validation errors:", errors);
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
            <Input
              {...field}
              className={inputClass}
              placeholder="leminhquang"
            />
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
            <Input {...field} className={inputClass} placeholder="0047750802" />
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
              placeholder="expert@gmail.com"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="category"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">Category</Label>
            <Input
              {...field}
              className={inputClass}
              placeholder="AI Automation"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="bio"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div className="col-span-2">
            <Label className="mb-1 block text-xs font-semibold">Bio</Label>
            <Textarea
              {...field}
              className="min-h-16 w-full resize-none rounded-xl border px-4 py-2 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0"
              placeholder="Introduce yourself..."
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="skills"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">Skills</Label>
            <Input
              {...field}
              className={inputClass}
              placeholder="Chatbot, Python, Automation..."
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="yearsOfExperience"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div>
            <Label className="mb-1 block text-xs font-semibold">
              Years Of Experience
            </Label>
            <Input
              {...field}
              type="number"
              onChange={(e) => {
                field.onChange(
                  e.target.value === "" ? undefined : e.target.valueAsNumber
                );
              }}
              value={field.value ?? ""}
              className={inputClass}
              placeholder="0"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Controller
        name="portfolioUrl"
        control={formRegister.control}
        render={({ field, fieldState }) => (
          <div className="col-span-2">
            <Label className="mb-1 block text-xs font-semibold">
              Portfolio URL
            </Label>
            <Input
              {...field}
              value={field.value || ""} // đảm bảo luôn là chuỗi
              className={inputClass}
              placeholder="https://portfolio.com"
            />
            <p className={errorClass}>{fieldState.error?.message}</p>
          </div>
        )}
      />

      <Button
        type="submit"
        disabled={isUploadingAvatar || expertRegister.isPending}
        className="col-span-2 mt-3 h-10 rounded-xl bg-gray-200 text-gray-900 hover:bg-gray-300"
      >
        {isUploadingAvatar || expertRegister.isPending
          ? "Registering..."
          : "Register"}
      </Button>
    </form>
  );
}

export default ExpertRegisterForm;

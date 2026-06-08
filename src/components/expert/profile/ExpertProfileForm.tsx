import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import {
  expertProfileValidation,
  type ExpertProfileFormValues,
} from "@/validation/expert.profile";

import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { uploadAvatar } from "@/services/uploadAvatar";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { updateExpertProfileApi } from "@/services/expertApi";
import type { UpdateExpertProfileRequest } from "@/types/expert.type";

function ExpertProfileForm() {
  const user = useSelector((state: RootState) => state.user);
  const expertProfile = user?.expertProfile;
  const initialAvatarUrl = user?.avatarUrl ?? null;

  const { avatarFile, selectAvatar } = useAvatarPreview(initialAvatarUrl);

  const [isSaving, setIsSaving] = useState(false);

  const saveExpertProfileMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: UpdateExpertProfileRequest;
    }) => updateExpertProfileApi(id, data),

    onSuccess: () => {
      toast.success("Update profile successfully");
    },

    onError: () => {
      toast.error("Update profile failed");
    },
  });

  const form = useForm<ExpertProfileFormValues>({
    resolver: zodResolver(expertProfileValidation),
    mode: "onBlur",
    defaultValues: {
      user: {
        username: user?.username ?? "",
        fullName: user?.fullName ?? "",
        email: user?.email ?? "",
        phone: user?.phone ?? "",
        avatarUrl: initialAvatarUrl,
      },

      expertProfileId: expertProfile?.expertProfileId ?? 0,

      bio: expertProfile?.bio ?? "",
      category: expertProfile?.category ?? "",
      skills: expertProfile?.skills ?? "",
      yearsOfExperience: expertProfile?.yearsOfExperience ?? 0,
      portfolioUrl: expertProfile?.portfolioUrl ?? "",

      rating: expertProfile?.rating ?? 0,
      completedProjects: expertProfile?.completedProjects ?? 0,
    },
  });

  const onSubmit = async (data: ExpertProfileFormValues) => {
    try {
      setIsSaving(true);

      const uploadedAvatarUrl = avatarFile
        ? await uploadAvatar(avatarFile)
        : data.user.avatarUrl;

      const updateExpertProfileRequest: UpdateExpertProfileRequest = {
        fullName: data.user.fullName,
        email: data.user.email,
        phone: data.user.phone,
        avatarUrl: uploadedAvatarUrl,

        bio: data.bio,
        category: data.category,
        skills: data.skills,
        yearsOfExperience: data.yearsOfExperience,
        portfolioUrl: data.portfolioUrl,
      };

      form.setValue("user.avatarUrl", uploadedAvatarUrl ?? null);

      saveExpertProfileMutation.mutate({
        id: data.expertProfileId,
        data: updateExpertProfileRequest,
      });
    } catch {
      toast.error("Failed to upload avatar. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 rounded-[32px] bg-gray-100 p-6 lg:grid-cols-[380px_1fr]">
        <div className="space-y-6">
          <Controller
            name="user.avatarUrl"
            control={form.control}
            render={({ field }) => (
              <div className="rounded-[26px] bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-[#061f1a]">
                  Profile Avatar
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Change your profile picture
                </p>

                <div className="mt-5 flex flex-col items-center gap-4">
                  <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border-4 border-[#0f4a3a]/10 bg-gray-100 text-xl font-semibold text-gray-500">
                    {field.value ? (
                      <img
                        src={field.value}
                        alt="Avatar preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      "EX"
                    )}
                  </div>

                  <div className="text-center">
                    <Label className="cursor-pointer rounded-xl bg-[#0f4a3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0c3c30]">
                      Upload avatar
                      <Input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];

                          if (!file) return;

                          const previewUrl = selectAvatar(file);
                          field.onChange(previewUrl);
                          e.target.value = "";
                        }}
                      />
                    </Label>
                  </div>
                </div>
              </div>
            )}
          />

          <div className="rounded-[26px] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#061f1a]">
              Account Information
            </h2>

            <p className="mb-5 mt-1 text-sm text-gray-500">
              Basic information from your registered account
            </p>

            <div className="space-y-4">
              <Controller
                name="user.fullName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Full Name</FieldLabel>

                    <Input
                      {...field}
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="user.username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Username</FieldLabel>

                    <Input
                      {...field}
                      readOnly
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="user.phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Phone</FieldLabel>

                    <Input
                      {...field}
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="user.email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Email</FieldLabel>

                    <Input
                      {...field}
                      type="email"
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          </div>
        </div>

        <div className="flex h-full flex-col rounded-[26px] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#061f1a]">
            Professional Information
          </h2>

          <p className="mb-5 mt-1 text-sm text-gray-500">
            Information about your expert profile and skills
          </p>

          <div className="mb-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Rating</p>
              <p className="mt-1 text-2xl font-bold text-[#061f1a]">
                {form.watch("rating") ?? 0}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Completed Projects</p>
              <p className="mt-1 text-2xl font-bold text-[#061f1a]">
                {form.watch("completedProjects") ?? 0}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Controller
              name="category"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Category</FieldLabel>

                  <Input
                    {...field}
                    value={field.value ?? ""}
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="yearsOfExperience"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Years Of Experience</FieldLabel>

                  <Input
                    {...field}
                    type="number"
                    value={field.value ?? ""}
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      field.onChange(
                        e.target.value === ""
                          ? undefined
                          : e.target.valueAsNumber,
                      );
                    }}
                  />

                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="portfolioUrl"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="col-span-2">
                  <FieldLabel>Portfolio URL</FieldLabel>

                  <Input
                    {...field}
                    value={field.value ?? ""}
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="skills"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="col-span-2">
                  <FieldLabel>Skills</FieldLabel>

                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    className="min-h-24"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="bio"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="col-span-2">
                  <FieldLabel>Bio</FieldLabel>

                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    className="min-h-40"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <div className="mt-auto flex justify-end pt-10">
            <Button
              type="submit"
              disabled={isSaving || saveExpertProfileMutation.isPending}
              className="h-10 rounded-xl bg-[#0f4a3a] px-6 text-white hover:bg-[#0c3c30]"
            >
              <Save size={18} className="mr-2" />
              {isSaving || saveExpertProfileMutation.isPending
                ? "Saving..."
                : "Save changes"}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ExpertProfileForm;

import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Save } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import type { RootState } from "@/redux/store";
import {
  getExpertProfileApi,
  updateExpertProfileApi,
} from "@/services/expertApi";
import { uploadAvatar } from "@/services/uploadAvatar";
import type { UpdateExpertProfileRequest } from "@/types/expert.type";
import {
  formatExpertCategory,
  formatExpertSkills,
} from "@/utils/expertProfile";
import {
  expertProfileValidation,
  type ExpertProfileFormValues,
} from "@/validation/expert.profile";
import ExpertVerificationStatusCard from "./ExpertVerificationStatusCard";

function getProfileFormValues(user: RootState["currentUser"]) {
  const expertProfile = user?.expertProfile;

  return {
    user: {
      username: user?.username ?? "",
      fullName: user?.fullName ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      avatarUrl: user?.avatarUrl ?? null,
    },
    expertProfileId: expertProfile?.expertProfileId ?? 0,
    bio: expertProfile?.bio ?? "",
    category: formatExpertCategory(expertProfile?.category ?? null),
    skills: formatExpertSkills(expertProfile?.skills ?? null),
    yearsOfExperience:
      expertProfile?.yearsOfExperience ?? expertProfile?.yearOfExperience ?? 0,
    portfolioUrl: expertProfile?.portfolioUrl ?? "",
    rating: expertProfile?.rating ?? 0,
    completedProjects: expertProfile?.completedProjects ?? 0,
  };
}

function ExpertProfileForm() {
  const user = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const expertProfileId = user?.expertProfile?.expertProfileId;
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
    onSuccess: (data, variables) => {
      const updatedUser = {
        ...data,
        expertProfile: data.expertProfile
          ? {
              ...data.expertProfile,
              yearsOfExperience: variables.data.yearOfExperience,
            }
          : data.expertProfile,
      };
      dispatch(setCurrentUser(updatedUser));
      form.reset(getProfileFormValues(updatedUser));
      toast.success("Update profile successfully");
    },
    onError: () => {
      toast.error("Update profile failed");
    },
  });

  const form = useForm<ExpertProfileFormValues>({
    resolver: zodResolver(expertProfileValidation),
    mode: "onBlur",
    defaultValues: getProfileFormValues(user),
  });
  const expertProfileQuery = useQuery({
    queryKey: ["expert-profile", expertProfileId],
    queryFn: () => getExpertProfileApi(expertProfileId ?? 0),
    enabled: Boolean(expertProfileId),
  });

  useEffect(() => {
    form.reset(getProfileFormValues(user));
  }, [form, user]);

  useEffect(() => {
    if (!expertProfileQuery.data || !user) return;

    const updatedUser = {
      ...user,
      expertProfile: {
        ...expertProfileQuery.data,
        yearsOfExperience:
          expertProfileQuery.data.yearsOfExperience ??
          expertProfileQuery.data.yearOfExperience ??
          0,
      },
    };

    dispatch(setCurrentUser(updatedUser));
    form.reset(getProfileFormValues(updatedUser));
  }, [dispatch, expertProfileQuery.data, form, user?.userId]);

  const rating = useWatch({ control: form.control, name: "rating" }) ?? 0;
  const completedProjects =
    useWatch({ control: form.control, name: "completedProjects" }) ?? 0;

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
        yearOfExperience: data.yearsOfExperience,
        yearsOfExperience: data.yearsOfExperience,
        portfolioUrl: data.portfolioUrl,
      };

      // form.setValue("user.avatarUrl", uploadedAvatarUrl ?? null);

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
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 rounded-3xl bg-muted p-6 lg:grid-cols-[380px_1fr]">
        <div className="space-y-6">
          <Controller
            name="user.avatarUrl"
            control={form.control}
            render={({ field }) => (
              <Card>
                <CardHeader>
                  <CardTitle>Profile Avatar</CardTitle>
                  <CardDescription>Change your profile picture</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col items-center gap-4">
                  <Avatar className="size-36 border-4 border-primary/10">
                    <AvatarImage src={field.value ?? ""} alt="Avatar preview" />
                    <AvatarFallback className="text-xl font-semibold">
                      EX
                    </AvatarFallback>
                  </Avatar>

                  <Label className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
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
                </CardContent>
              </Card>
            )}
          />

          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>
                Basic information from your registered account
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <Controller
                name="user.fullName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Full Name</FieldLabel>
                    <Input
                      {...field}
                      readOnly
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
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
                    <FieldError errors={[fieldState.error]} />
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
                      readOnly
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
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
                      readOnly
                      type="email"
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </CardContent>
          </Card>

          <ExpertVerificationStatusCard />
        </div>

        <Card className="flex h-full flex-col">
          <CardHeader>
            <CardTitle>Professional Information</CardTitle>
            <CardDescription>
              Information about your expert profile and skills
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col">
            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-muted p-4">
                <p className="text-sm text-muted-foreground">Rating</p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {rating}
                </p>
              </div>

              <div className="rounded-xl bg-muted p-4">
                <p className="text-sm text-muted-foreground">
                  Completed Projects
                </p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {completedProjects}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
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
                    <FieldError errors={[fieldState.error]} />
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
                      value={field.value ?? 0}
                      aria-invalid={fieldState.invalid}
                      onChange={(e) => {
                        field.onChange(
                          e.target.value === ""
                            ? 0
                            : e.target.valueAsNumber
                        );
                      }}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                name="portfolioUrl"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="sm:col-span-2">
                    <FieldLabel>Portfolio URL</FieldLabel>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                name="skills"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="sm:col-span-2">
                    <FieldLabel>Skills</FieldLabel>
                    <Textarea
                      {...field}
                      value={field.value ?? ""}
                      className="min-h-24"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                name="bio"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="sm:col-span-2">
                    <FieldLabel>Bio</FieldLabel>
                    <Textarea
                      {...field}
                      value={field.value ?? ""}
                      className="min-h-40"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>

            <div className="mt-auto flex justify-end pt-10">
              <Button
                type="submit"
                disabled={isSaving || saveExpertProfileMutation.isPending}
                className="h-10 px-6"
              >
                <Save className="mr-2 size-4" />
                {isSaving || saveExpertProfileMutation.isPending
                  ? "Saving..."
                  : "Save changes"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}

export default ExpertProfileForm;

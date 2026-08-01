import { useEffect, useMemo, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BriefcaseBusiness, Save, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import SkillMultiSelect from "@/components/common/SkillMultiSelect";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import type { RootState } from "@/redux/store";
import { categoryApi } from "@/services/categoryApi";
import {
  getExpertProfileApi,
  updateExpertProfileApi,
} from "@/services/expertApi";
import { uploadAvatar } from "@/services/uploadAvatar";
import type { ApiError } from "@/types/ApiError.type";
import type { UpdateExpertProfileRequest } from "@/types/expert.type";
import {
  expertProfileValidation,
  type ExpertProfileFormValues,
} from "@/validation/expert.profile";
import ExpertVerificationStatusCard from "./ExpertVerificationStatusCard";

function getProfileFormValues(
  user: RootState["currentUser"],
): ExpertProfileFormValues {
  const expertProfile = user?.expertProfile;
  const category = expertProfile?.category;
  const skills = expertProfile?.skills;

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
    categoryId:
      category && typeof category === "object" ? category.categoryId : 0,
    skillIds: Array.isArray(skills)
      ? skills.map((skill) => skill.skillId)
      : [],
    yearsOfExperience:
      expertProfile?.yearsOfExperience ?? expertProfile?.yearOfExperience ?? 0,
    rating: Number(expertProfile?.rating ?? 0),
    completedProjects: expertProfile?.completedProjects ?? 0,
  };
}

function ExpertProfileForm() {
  const user = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const expertProfileId = user?.expertProfile?.expertProfileId;
  const initialAvatarUrl = user?.avatarUrl ?? null;
  const { avatarFile, selectAvatar } = useAvatarPreview(initialAvatarUrl);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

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

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: categoryApi.getCategories,
  });

  const saveExpertProfileMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: UpdateExpertProfileRequest;
    }) => updateExpertProfileApi(id, data),
    onSuccess: (updatedUser, variables) => {
      dispatch(setCurrentUser(updatedUser));
      queryClient.setQueryData(
        ["expert-profile", variables.id],
        updatedUser.expertProfile,
      );
      form.reset(getProfileFormValues(updatedUser));
      toast.success("Cập nhật hồ sơ thành công");
    },
    onError: (error: ApiError) => {
      toast.error(
        error.response?.data?.messages ??
          error.response?.data?.message ??
          "Cập nhật hồ sơ thất bại",
      );
    },
  });

  useEffect(() => {
    form.reset(getProfileFormValues(user));
  }, [form, user]);

  useEffect(() => {
    if (!expertProfileQuery.data || !user) return;

    const currentProfile = user.expertProfile;
    const nextProfile = expertProfileQuery.data;
    const hasSameStatistics =
      currentProfile?.updateAt === nextProfile.updateAt &&
      Number(currentProfile?.rating ?? 0) === Number(nextProfile.rating ?? 0) &&
      (currentProfile?.ratingCount ?? 0) === (nextProfile.ratingCount ?? 0) &&
      (currentProfile?.completedProjects ?? 0) ===
        (nextProfile.completedProjects ?? 0);

    if (currentProfile && hasSameStatistics) return;

    dispatch(
      setCurrentUser({
        ...user,
        expertProfile: {
          ...expertProfileQuery.data,
          yearsOfExperience:
            expertProfileQuery.data.yearsOfExperience ??
            expertProfileQuery.data.yearOfExperience ??
            0,
        },
      }),
    );
  }, [dispatch, expertProfileQuery.data, user]);

  const rating = useWatch({ control: form.control, name: "rating" }) ?? 0;
  const completedProjects =
    useWatch({ control: form.control, name: "completedProjects" }) ?? 0;
  const yearsOfExperience =
    useWatch({ control: form.control, name: "yearsOfExperience" }) ?? 0;
  const selectedCategoryId =
    useWatch({ control: form.control, name: "categoryId" }) ?? 0;
  const avatarUrl = useWatch({
    control: form.control,
    name: "user.avatarUrl",
  });
  const fullName = useWatch({ control: form.control, name: "user.fullName" });

  const selectedCategoryName = useMemo(
    () =>
      categoriesQuery.data?.find(
        (category) => category.categoryId === selectedCategoryId,
      )?.categoryName ?? "Chưa chọn danh mục",
    [categoriesQuery.data, selectedCategoryId],
  );

  const initials = useMemo(() => {
    const name = (fullName ?? "").trim();
    if (!name) return "CG";

    return name
      .split(/\s+/)
      .slice(-2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }, [fullName]);

  const isSaving =
    isUploadingAvatar || saveExpertProfileMutation.isPending;

  const onSubmit = async (data: ExpertProfileFormValues) => {
    try {
      setIsUploadingAvatar(true);
      const uploadedAvatarUrl = avatarFile
        ? await uploadAvatar(avatarFile)
        : data.user.avatarUrl;

      await saveExpertProfileMutation.mutateAsync({
        id: data.expertProfileId,
        data: {
          username: data.user.username,
          fullName: data.user.fullName,
          email: data.user.email,
          phone: data.user.phone,
          avatarUrl: uploadedAvatarUrl,
          bio: data.bio,
          categoryId: data.categoryId,
          skillIds: data.skillIds,
          yearOfExperience: data.yearsOfExperience,
        },
      });
    } catch (error) {
      if (!(error as ApiError).response) {
        toast.error("Tải ảnh đại diện thất bại. Vui lòng thử lại.");
      }
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto w-full max-w-7xl space-y-5"
    >
      <Card>
        <CardContent className="grid gap-6 p-5 lg:grid-cols-[minmax(16rem,1fr)_repeat(3,minmax(9rem,0.55fr))] lg:items-center">
          <Controller
            name="user.avatarUrl"
            control={form.control}
            render={({ field }) => (
              <div className="flex min-w-0 items-center gap-4">
                <Avatar className="size-20 shrink-0 border-4 border-primary/10">
                  <AvatarImage src={avatarUrl ?? ""} alt="Ảnh đại diện chuyên gia" />
                  <AvatarFallback className="text-lg font-semibold">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="truncate text-xl font-bold">
                    {user?.fullName || "Hồ sơ chuyên gia"}
                  </p>
                  <p className="mt-1 truncate text-sm text-muted-foreground">
                    {selectedCategoryName}
                  </p>
                  <Label
                    htmlFor="expert-avatar"
                    className="mt-3 inline-flex cursor-pointer text-sm font-semibold text-primary hover:underline"
                  >
                    Thay ảnh đại diện
                  </Label>
                  <Input
                    id="expert-avatar"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={isSaving}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;

                      field.onChange(selectAvatar(file));
                      event.target.value = "";
                    }}
                  />
                </div>
              </div>
            )}
          />

          <div className="border-t pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-4 text-amber-500" />
              Đánh giá
            </div>
            <p className="mt-2 text-2xl font-bold">
              {Number(rating).toLocaleString("vi-VN", {
                maximumFractionDigits: 2,
              })}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / 5
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {user?.expertProfile?.ratingCount ?? 0} lượt đánh giá
            </p>
          </div>

          <div className="border-t pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BriefcaseBusiness className="size-4 text-primary" />
              Dự án hoàn thành
            </div>
            <p className="mt-2 text-2xl font-bold">{completedProjects}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Lấy từ dự án đã nghiệm thu
            </p>
          </div>

          <div className="border-t pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <p className="text-sm text-muted-foreground">Kinh nghiệm</p>
            <p className="mt-2 text-2xl font-bold">{yearsOfExperience}</p>
            <p className="mt-1 text-xs text-muted-foreground">năm</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid items-stretch gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="h-full">
          <CardHeader className="pb-4">
            <CardTitle>Thông tin tài khoản</CardTitle>
            <CardDescription>
              Cập nhật thông tin dùng để liên hệ và hiển thị trên hệ thống
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Controller
              name="user.fullName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Họ và tên</FieldLabel>
                  <Input {...field} value={field.value ?? ""} />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              name="user.username"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel>Tên đăng nhập</FieldLabel>
                  <Input {...field} value={field.value ?? ""} disabled />
                  <p className="text-xs text-muted-foreground">
                    Tên đăng nhập không thể thay đổi
                  </p>
                </Field>
              )}
            />

            <Controller
              name="user.phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Số điện thoại</FieldLabel>
                  <Input {...field} value={field.value ?? ""} />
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
                  <Input {...field} type="email" value={field.value ?? ""} />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </CardContent>
        </Card>

        <Card className="h-full">
          <CardHeader className="pb-4">
            <CardTitle>Thông tin chuyên môn</CardTitle>
            <CardDescription>
              Danh mục và kỹ năng được lấy trực tiếp từ dữ liệu hệ thống
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Controller
              name="categoryId"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Danh mục</FieldLabel>
                  <Select
                    value={field.value ? String(field.value) : undefined}
                    onValueChange={(value) => field.onChange(Number(value))}
                    disabled={categoriesQuery.isLoading || categoriesQuery.isError}
                  >
                    <SelectTrigger className="h-10 w-full">
                      <SelectValue
                        placeholder={
                          categoriesQuery.isLoading
                            ? "Đang tải danh mục..."
                            : "Chọn danh mục"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {(categoriesQuery.data ?? []).map((category) => (
                        <SelectItem
                          key={category.categoryId}
                          value={String(category.categoryId)}
                        >
                          {category.categoryName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {categoriesQuery.isError ? (
                    <p className="text-sm text-destructive">
                      Không thể tải danh mục từ cơ sở dữ liệu.
                    </p>
                  ) : null}
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              name="yearsOfExperience"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Số năm kinh nghiệm</FieldLabel>
                  <Input
                    {...field}
                    type="number"
                    min={0}
                    value={field.value ?? 0}
                    onChange={(event) =>
                      field.onChange(
                        event.target.value === ""
                          ? 0
                          : event.target.valueAsNumber,
                      )
                    }
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              name="skillIds"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="sm:col-span-2">
                  <SkillMultiSelect
                    value={field.value}
                    onValueChange={field.onChange}
                    label="Kỹ năng"
                    placeholder="Chọn kỹ năng chuyên môn..."
                    error={fieldState.error?.message}
                  />
                </div>
              )}
            />

            <Controller
              name="bio"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="sm:col-span-2">
                  <FieldLabel>Giới thiệu</FieldLabel>
                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    className="min-h-28 resize-y"
                    placeholder="Mô tả kinh nghiệm, thế mạnh và cách bạn làm việc..."
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </CardContent>
        </Card>
      </div>

      <ExpertVerificationStatusCard />

      <div className="sticky bottom-4 z-10 flex justify-end">
        <Button type="submit" disabled={isSaving} className="h-11 px-6 shadow-lg">
          <Save className="size-4" />
          {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
        </Button>
      </div>
    </form>
  );
}

export default ExpertProfileForm;

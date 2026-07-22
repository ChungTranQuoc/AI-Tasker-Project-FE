import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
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
import { updateClientProfileApi } from "@/services/clientApi";
import { uploadAvatar } from "@/services/uploadAvatar";
import type { UpdateClientProfileRequest } from "@/types/client.type";
import {
  clientProfileValidation,
  type ClientProfileFormValues,
} from "@/validation/client.profile";

function ClientProfileForm() {
  const user = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const clientProfile = user?.clientProfile;
  const initialAvatarUrl = user?.avatarUrl ?? null;
  const { avatarFile, selectAvatar } = useAvatarPreview(initialAvatarUrl);
  const [isSaving, setIsSaving] = useState(false);

  const saveClientProfileMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: UpdateClientProfileRequest;
    }) => updateClientProfileApi(id, data),
    onSuccess: (data) => {
      dispatch(setCurrentUser(data));
      toast.success("Cập nhật hồ sơ thành công");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.messages);
    },
  });

  const form = useForm<ClientProfileFormValues>({
    resolver: zodResolver(clientProfileValidation),
    mode: "onBlur",
    defaultValues: {
      user: {
        username: user?.username ?? "",
        email: user?.email ?? "",
        fullName: user?.fullName ?? "",
        role: user?.role ?? "",
        phone: user?.phone ?? "",
        avatarUrl: initialAvatarUrl,
      },
      clientProfileId: clientProfile?.clientProfileId ?? 0,
      companyName: clientProfile?.companyName ?? "",
      contactName: clientProfile?.contactName ?? "",
      businessField: clientProfile?.businessField ?? "",
      address: clientProfile?.address ?? "",
      description: clientProfile?.description ?? "",
    },
  });

  const onSubmit = async (data: ClientProfileFormValues) => {
    try {
      setIsSaving(true);

      const uploadedAvatarUrl = avatarFile
        ? await uploadAvatar(avatarFile)
        : data.user.avatarUrl;

      const updateClientProfileRequest: UpdateClientProfileRequest = {
        fullName: data.user.fullName,
        email: data.user.email,
        phone: data.user.phone,
        role: data.user.role,
        avatarUrl: uploadedAvatarUrl,
        companyName: data.companyName,
        contactName: data.contactName,
        businessField: data.businessField,
        address: data.address,
        description: data.description,
      };
      console.log("data to update", updateClientProfileRequest);
      saveClientProfileMutation.mutate({
        id: data.clientProfileId,
        data: updateClientProfileRequest,
      });
    } catch {
      toast.error("Tải ảnh đại diện lên thất bại. Vui lòng thử lại.");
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
                  <CardTitle>Ảnh đại diện hồ sơ</CardTitle>
                  <CardDescription>Thay đổi ảnh đại diện của bạn</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col items-center gap-4">
                  <Avatar className="size-36 border-4 border-primary/10">
                    <AvatarImage src={field.value ?? ""} alt="Xem trước ảnh đại diện" />
                    <AvatarFallback className="text-xl font-semibold">
                      KH
                    </AvatarFallback>
                  </Avatar>

                  <Label className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                    Tải ảnh đại diện lên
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
              <CardTitle>Thông tin tài khoản</CardTitle>
              <CardDescription>
                Thông tin cơ bản từ tài khoản đã đăng ký
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <Controller
                name="user.fullName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Họ và tên</FieldLabel>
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
                    <FieldLabel>Tên người dùng</FieldLabel>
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
                    <FieldLabel>Số điện thoại</FieldLabel>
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
        </div>

        <Card className="flex min-h-[720px] flex-col">
          <CardHeader>
            <CardTitle>Thông tin công ty</CardTitle>
            <CardDescription>
              Thông tin về công ty và hồ sơ kinh doanh của bạn
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col">
            <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
              <Controller
                name="companyName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Tên công ty</FieldLabel>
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
                name="contactName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Tên người liên hệ</FieldLabel>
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
                name="businessField"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Lĩnh vực kinh doanh</FieldLabel>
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
                name="address"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Địa chỉ</FieldLabel>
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
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="sm:col-span-2">
                    <FieldLabel>Mô tả</FieldLabel>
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
                disabled={isSaving || saveClientProfileMutation.isPending}
                className="h-10 px-6"
              >
                <Save className="mr-2 size-4" />
                {isSaving || saveClientProfileMutation.isPending
                  ? "Đang lưu..."
                  : "Lưu thay đổi"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}

export default ClientProfileForm;

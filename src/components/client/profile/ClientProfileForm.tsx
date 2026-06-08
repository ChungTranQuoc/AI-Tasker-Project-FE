import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import {
  clientProfileValidation,
  type ClientProfileFormValues,
} from "@/validation/client.profile";

import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { uploadAvatar } from "@/services/uploadAvatar";
import { useAvatarPreview } from "@/hooks/useAvatarPreview";
import { toast } from "react-toastify";
import { updateClientProfileApi } from "@/services/clientApi";
import { useMutation } from "@tanstack/react-query";
import type { UpdateClientProfileRequest } from "@/types/client.type";
import { login } from "@/redux/features/userSlice";

function ClientProfileForm() {
  //useSelector dùng để lấy dữ liệu trong redux
  //(state : {user : User}) => Ở đây bạn đang tự bịa kiểu dữ liệu cho state.

  // state = {
  //   user: User,
  // };

  // => và trong redux có user:userSlice nên có thể lấy được

  //RootState là kiểu dữ liệu gốc của redux nên có thể hiểu và lấy được hết Feature trong reduce
  //   reducer: {
  //   user: userReducer,
  //   post: postReducer,
  // },

  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const clientProfile = user?.clientProfile;
  const initialAvatarUrl = user?.avatarUrl ?? null;
  const { avatarFile, selectAvatar } = useAvatarPreview(initialAvatarUrl);
  //useAvatarPreview(initialAvatarUrl) là custom hook
  // bên trong useAvatarPreview có useState nên khi
  //ClientProfileForm gọi useAvatarPreview  thì data trong useState của bên custom hook cũng có bên ClientProfileForm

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
      dispatch(login(data.user));
      toast.success("Update profile successfully");
    },

    onError: () => {
      toast.error("Update profile failed");
    },
  });

  const form = useForm<ClientProfileFormValues>({
    resolver: zodResolver(clientProfileValidation),
    mode: "onBlur",
    defaultValues: {
      user: {
        //? optional changing
        username: user?.username ?? "",
        email: user?.email ?? "",
        fullName: user?.fullName ?? "",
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
        : data.user.avatarUrl; //Thì giữ avatar cũ.

      // const payload = {
      //   ...data,
      //   user: {
      //     ...data.user,
      //     avatarUrl: uploadedAvatarUrl, //Nghĩa là thay blob: tạm bằng URL thật từ Supabase.
      //   },
      // };
      //   form.setValue("user.avatarUrl", uploadedAvatarUrl ?? null);
      //   console.log("Client profile update:", payload);
      // }
      const updateClientProfileRequest: UpdateClientProfileRequest = {
        fullName: data.user.fullName,
        email: data.user.email,
        phone: data.user.phone,
        avatarUrl: uploadedAvatarUrl,

        companyName: data.companyName,
        contactName: data.contactName,
        businessField: data.businessField,
        address: data.address,
        description: data.description,
      };

      saveClientProfileMutation.mutate({
        id: data.clientProfileId,
        data: updateClientProfileRequest,
      });
    } catch {
      toast.error("Failed to upload avatar. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  //=========== css khi nhấn vào ô input
  const inputClass =
    "h-10 w-full rounded-xl border bg-white px-4 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0";

  const errorClass = "mt-1 text-xs text-red-500";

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
                      "CN"
                    )}
                  </div>

                  <div className="text-center">
                    <Label className="cursor-pointer rounded-xl bg-[#0f4a3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0c3c30]">
                      Upload avatar
                      <Input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        // khi bấm thay đổi onChange chạy
                        onChange={(e) => {
                          const file = e.target.files?.[0];

                          if (!file) return;

                          //tạo 1 đường dẫn tạm trong browser cho file ảnh vừa chọn
                          const previewUrl = selectAvatar(file); // gọi selectAvatar(file)
                          field.onChange(previewUrl); //Cập nhật giá trị form user.avatarUrl = previewUrl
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
                  <div>
                    <Label className="mb-1 block text-xs font-semibold">
                      Full Name
                    </Label>
                    <Input {...field} className={inputClass} />
                    <p className={errorClass}>{fieldState.error?.message}</p>
                  </div>
                )}
              />

              <Controller
                name="user.username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div>
                    <Label className="mb-1 block text-xs font-semibold">
                      Username
                    </Label>
                    <Input {...field} className={inputClass} />
                    <p className={errorClass}>{fieldState.error?.message}</p>
                  </div>
                )}
              />

              <Controller
                name="user.phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div>
                    <Label className="mb-1 block text-xs font-semibold">
                      Phone
                    </Label>
                    <Input {...field} className={inputClass} />
                    <p className={errorClass}>{fieldState.error?.message}</p>
                  </div>
                )}
              />

              <Controller
                name="user.email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div>
                    <Label className="mb-1 block text-xs font-semibold">
                      Email
                    </Label>
                    <Input {...field} type="email" className={inputClass} />
                    <p className={errorClass}>{fieldState.error?.message}</p>
                  </div>
                )}
              />
            </div>
          </div>
        </div>

        <div className="flex min-h-[720px] flex-col rounded-[26px] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#061f1a]">
            Company Information
          </h2>
          <p className="mb-5 mt-1 text-sm text-gray-500">
            Information about your company and business profile
          </p>

          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Controller
              name="companyName"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <Label className="mb-1 block text-xs font-semibold">
                    Company Name
                  </Label>
                  <Input {...field} className={inputClass} />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="contactName"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <Label className="mb-1 block text-xs font-semibold">
                    Contact Name
                  </Label>
                  <Input {...field} className={inputClass} />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="businessField"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <Label className="mb-1 block text-xs font-semibold">
                    Business Field
                  </Label>
                  <Input {...field} className={inputClass} />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="address"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <Label className="mb-1 block text-xs font-semibold">
                    Address
                  </Label>
                  <Input {...field} className={inputClass} />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="col-span-2">
                  <Label className="mb-1 block text-xs font-semibold">
                    Description
                  </Label>
                  <Textarea
                    {...field}
                    className="min-h-40 w-full resize-none rounded-xl border bg-white px-4 py-3 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />
          </div>

          <div className="mt-auto flex justify-end pt-10">
            <Button
              type="submit"
              // disabled={isSaving}
              disabled={isSaving || saveClientProfileMutation.isPending}
              className="h-10 rounded-xl bg-[#0f4a3a] px-6 text-white hover:bg-[#0c3c30]"
            >
              <Save size={18} className="mr-2" />
              {/* {isSaving ? "Saving..." : "Save changes"} */}
              {isSaving || saveClientProfileMutation.isPending ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ClientProfileForm;

// 1. User chọn file
// 2. input onChange chạy
// 3. selectAvatar(file) chạy
// 4. Trong selectAvatar:
//    - setAvatarFile(file)
//    - setAvatarPreviewUrl(nextPreviewUrl)
//    - return nextPreviewUrl
// 5. field.onChange(previewUrl) chạy
//    - react-hook-form cập nhật user.avatarUrl
// 6. Event handler kết thúc
// 7. React batch/gom các update lại
// 8. ClientProfileForm và Controller re-render

// State nằm trong hook file
// Nhưng state thuộc về component gọi hook

//========sau khi re-render-----
// avatarFile = file thật mới chọn
// selectAvatar = function để chọn ảnh lần sau\
// khi submit vì avatarFile đã có data mới nên sẽ gọi superbase

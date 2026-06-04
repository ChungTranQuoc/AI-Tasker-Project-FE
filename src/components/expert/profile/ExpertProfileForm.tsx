import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
  expertProfileValidation,
  type ExpertProfileFormValues,
} from "@/validation/expert.profile";

function ExpertProfileForm() {
  const form = useForm<ExpertProfileFormValues>({
    resolver: zodResolver(expertProfileValidation),
    mode: "onBlur",
    defaultValues: {
      userId: 1,
      expertProfileId: 1,

      avatarUrl: null,

      fullName: "Le Minh Quang",
      username: "quanglm",
      phone: "0947750802",
      email: "expert@gmail.com",

      bio: "AI Automation Expert",
      category: "Machine Learning",
      skills: "Python, TensorFlow, React",
      yearsOfExperience: 3,
      portfolioUrl: "https://portfolio.com",

      rating: 4.8,
      completedProjects: 25,
    },
  });

  const onSubmit = (data: ExpertProfileFormValues) => {
    console.log("Expert profile form data:", data);
  };

  const inputClass =
    "h-10 w-full rounded-xl border bg-white px-4 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0";

  const readOnlyInputClass =
    "h-10 w-full cursor-not-allowed rounded-xl border bg-gray-100 px-4 text-gray-500 outline-none focus:border-gray-300 focus-visible:ring-0 focus-visible:ring-offset-0";

  const textareaClass =
    "w-full resize-none rounded-xl border bg-white px-4 py-3 outline-none focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 rounded-[32px] bg-gray-100 p-6 lg:grid-cols-[380px_1fr]">
        <div className="space-y-6">
          <Controller
            name="avatarUrl"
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

                          const previewUrl = URL.createObjectURL(file);
                          field.onChange(previewUrl);
                        }}
                      />
                    </Label>

                    <p className="mt-3 text-sm text-gray-500">
                      JPG, PNG or WebP image
                    </p>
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
                name="fullName"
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
                name="username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div>
                    <Label className="mb-1 block text-xs font-semibold">
                      Username
                    </Label>
                    <Input {...field} readOnly className={readOnlyInputClass} />
                    <p className={errorClass}>{fieldState.error?.message}</p>
                  </div>
                )}
              />

              <Controller
                name="phone"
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
                name="email"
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
                <div>
                  <Label className="mb-1 block text-xs font-semibold">
                    Category
                  </Label>
                  <Input {...field} className={inputClass} />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="yearsOfExperience"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <Label className="mb-1 block text-xs font-semibold">
                    Years Of Experience
                  </Label>
                  <Input
                    {...field}
                    type="number"
                    value={field.value ?? ""}
                    onChange={(e) => {
                      field.onChange(
                        e.target.value === ""
                          ? undefined
                          : e.target.valueAsNumber
                      );
                    }}
                    className={inputClass}
                  />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="portfolioUrl"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="col-span-2">
                  <Label className="mb-1 block text-xs font-semibold">
                    Portfolio URL
                  </Label>
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    className={inputClass}
                  />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="skills"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="col-span-2">
                  <Label className="mb-1 block text-xs font-semibold">
                    Skills
                  </Label>
                  <Textarea
                    {...field}
                    className={`${textareaClass} min-h-24`}
                  />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />

            <Controller
              name="bio"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="col-span-2">
                  <Label className="mb-1 block text-xs font-semibold">
                    Bio
                  </Label>
                  <Textarea
                    {...field}
                    className={`${textareaClass} min-h-40`}
                  />
                  <p className={errorClass}>{fieldState.error?.message}</p>
                </div>
              )}
            />
          </div>

          <div className="mt-auto flex justify-end pt-10">
            <Button
              type="submit"
              className="h-10 rounded-xl bg-[#0f4a3a] px-6 text-white hover:bg-[#0c3c30]"
            >
              <Save size={18} className="mr-2" />
              Save changes
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ExpertProfileForm;

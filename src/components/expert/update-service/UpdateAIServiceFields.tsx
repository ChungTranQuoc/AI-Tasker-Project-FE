import { Controller, type Control } from "react-hook-form";
import {
  FileArchive,
  FileText,
  ImagePlus,
  PlayCircle,
  Upload,
  type LucideIcon,
} from "lucide-react";

import CategorySelect from "@/components/CategorySelect";
import SkillSelect from "@/components/SkillSelect";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import type { UpdateAIServiceFormValues } from "@/validation/updateAIService";

type FileUploadControlProps = {
  id: string;
  accept: string;
  description: string;
  error?: string;
  file?: File;
  icon: LucideIcon;
  inputName: string;
  inputRef: React.Ref<HTMLInputElement>;
  onBlur: () => void;
  onChange: (file?: File) => void;
  currentValue?: string;
};

function FileUploadControl({
  id,
  accept,
  description,
  error,
  file,
  icon: Icon,
  inputName,
  inputRef,
  onBlur,
  onChange,
  currentValue,
}: FileUploadControlProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className={`flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-muted px-5 py-5 text-center transition hover:border-primary hover:bg-primary/5 ${
          error ? "border-destructive bg-destructive/10" : "border-border"
        }`}
      >
        <input
          id={id}
          name={inputName}
          ref={inputRef}
          type="file"
          accept={accept}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.files?.[0])}
          className="sr-only"
        />

        <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-card text-muted-foreground shadow-sm">
          <Icon className="size-5" />
        </span>

        <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <Upload className="size-4" />
          Chọn tệp
        </span>

        <span className="mt-3 max-w-full truncate text-sm font-medium text-foreground">
          {file?.name ?? (currentValue ? "Tệp đã được tải lên" : "Chưa chọn tệp")}
        </span>

        <span className="mt-1 text-xs text-muted-foreground">
          {description}
        </span>
      </label>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

type UpdateAIServiceFieldsProps = {
  control: Control<UpdateAIServiceFormValues>;
  initialService?: {
    serviceImage?: string;
    videoDemo?: string;
    hasExistingDocFile?: boolean;
    hasExistingSourceFile?: boolean;
  };
};

function UpdateAIServiceFields({ control, initialService }: UpdateAIServiceFieldsProps) {
  return (
    <div className="space-y-9">
      <section>
        <h2 className="mb-5 text-xl font-bold text-foreground">
          Thông tin cơ bản
        </h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-foreground">
            Tên dịch vụ
          </label>

          <Controller
            name="serviceName"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Ví dụ: LLM tinh chỉnh cho phân tích tài chính"
                  className="h-14 border-border bg-card text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>

        <div className="mt-6">
          <CategorySelect<UpdateAIServiceFormValues>
            control={control}
            name="selectedCategoryId"
          />
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-foreground">
          Mô tả dịch vụ
        </h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-foreground">
            Mô tả dịch vụ
          </label>

          <Controller
            name="serviceDescription"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Textarea
                  {...field}
                  rows={6}
                  aria-invalid={fieldState.invalid}
                  placeholder="Mô tả dịch vụ, phương pháp kỹ thuật, kết quả mong đợi và những gì khách hàng sẽ nhận được..."
                  className="resize-none border-border bg-card text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-foreground">Nội dung đa phương tiện</h2>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-base font-semibold text-foreground">
              Ảnh dịch vụ
            </label>

            <Controller
              name="serviceImage"
              control={control}
              render={({ field, fieldState }) => (
                <FileUploadControl
                  id="service-image"
                  inputName={field.name}
                  inputRef={field.ref}
                  file={field.value}
                  icon={ImagePlus}
                  description="PNG, JPG, JPEG hoặc WEBP. Tối đa 10 MB."
                  error={fieldState.error?.message}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                  accept="image/*"
                  currentValue={initialService?.serviceImage}
                />
              )}
            />
          </div>

          <div className="space-y-2">
            <label className="text-base font-semibold text-foreground">
              Video giới thiệu
            </label>

            <Controller
              name="videoDemo"
              control={control}
              render={({ field, fieldState }) => (
                <FileUploadControl
                  id="video-demo"
                  inputName={field.name}
                  inputRef={field.ref}
                  file={field.value}
                  icon={PlayCircle}
                  description="MP4, WEBM, MOV, MP3, WAV hoặc M4A. Tối đa 50 MB."
                  error={fieldState.error?.message}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                  accept="video/mp4,video/webm,video/quicktime,audio/mpeg,audio/wav,audio/mp4,.mp4,.webm,.mov,.mp3,.wav,.m4a"
                  currentValue={initialService?.videoDemo}
                />
              )}
            />
          </div>
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-foreground">Kỹ năng</h2>

        <SkillSelect<UpdateAIServiceFormValues>
          control={control}
          name="selectedSkillIds"
        />
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-foreground">Định giá</h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-foreground">
            Phí dịch vụ (VND)
          </label>

          <Controller
            name="serviceFee"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  name={field.name}
                  ref={field.ref}
                  inputMode="numeric"
                  value={formatVndInput(field.value)}
                  onBlur={field.onBlur}
                  onChange={(event) =>
                    field.onChange(parseVndInput(event.target.value, 0))
                  }
                  aria-invalid={fieldState.invalid}
                  placeholder="Ví dụ: 499.000"
                  className="h-14 border-border bg-card text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-foreground">
          Tệp dịch vụ
        </h2>

        <div className="mb-4 rounded-lg border border-warning/30 bg-warning/10 p-4">
          <p className="text-sm text-warning">
            <span className="font-semibold">Lưu ý:</span> Nếu bạn không chọn tệp mới, các tệp hiện có sẽ được giữ nguyên.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-base font-semibold text-foreground">
              Tệp tài liệu
            </label>

            <Controller
              name="docFile"
              control={control}
              render={({ field, fieldState }) => (
                <FileUploadControl
                  id="doc-file"
                  inputName={field.name}
                  inputRef={field.ref}
                  file={field.value}
                  icon={FileText}
                  description="DOC, DOCX hoặc PDF. Tối đa 20 MB."
                  error={fieldState.error?.message}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                  accept=".doc,.docx,.pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf"
                />
              )}
            />
          </div>

          <div className="space-y-2">
            <label className="text-base font-semibold text-foreground">
              Tệp nguồn
            </label>

            <Controller
              name="sourceFile"
              control={control}
              render={({ field, fieldState }) => (
                <FileUploadControl
                  id="source-file"
                  inputName={field.name}
                  inputRef={field.ref}
                  file={field.value}
                  icon={FileArchive}
                  description="ZIP hoặc RAR. Tối đa 100 MB."
                  error={fieldState.error?.message}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                  accept=".zip,.rar,application/zip,application/x-zip-compressed,application/vnd.rar,application/x-rar-compressed"
                />
              )}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default UpdateAIServiceFields;

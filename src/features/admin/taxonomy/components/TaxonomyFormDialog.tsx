import { useState } from "react";
import type { FormEvent } from "react";
import { Tag } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { TaxonomyTarget } from "@/features/admin/taxonomy/types/adminTaxonomy.type";
import type { Category } from "@/features/taxonomy/types/category.type";
import type { CategoryPayload } from "@/features/taxonomy/types/categoryPayload.type";
import type { Skill } from "@/features/taxonomy/types/skill.type";
import type { SkillPayload } from "@/features/taxonomy/types/skillPayload.type";
import { slugify } from "@/features/taxonomy/utils/slugify";

type TaxonomyFormDialogProps = {
  isPending: boolean;
  target: TaxonomyTarget;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: CategoryPayload | SkillPayload) => void;
};

type TaxonomyFormErrors = Partial<
  Record<"name" | "slug" | "description", string>
>;

function TaxonomyFormDialog({
  isPending,
  target,
  onOpenChange,
  onSubmit,
}: TaxonomyFormDialogProps) {
  const isCategory = target.type === "CATEGORY";
  const item = target.item;
  const [name, setName] = useState(
    isCategory
      ? (item as Category | undefined)?.categoryName ?? ""
      : (item as Skill | undefined)?.skillName ?? "",
  );
  const [slug, setSlug] = useState(item?.slug ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [errors, setErrors] = useState<TaxonomyFormErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanDescription = description.trim();
    const cleanSlug = slugify(slug || cleanName);
    const nextErrors: TaxonomyFormErrors = {};

    if (cleanName.length < 2) {
      nextErrors.name = `Tên ${isCategory ? "danh mục" : "kỹ năng"} phải có ít nhất 2 ký tự`;
    } else if (cleanName.length > 100) {
      nextErrors.name = `Tên ${isCategory ? "danh mục" : "kỹ năng"} không được vượt quá 100 ký tự`;
    }

    if (!cleanSlug) {
      nextErrors.slug = "Slug không hợp lệ";
    } else if (cleanSlug.length > 120) {
      nextErrors.slug = "Slug không được vượt quá 120 ký tự";
    }

    if (isCategory && cleanDescription.length < 10) {
      nextErrors.description = "Mô tả danh mục phải có ít nhất 10 ký tự";
    } else if (cleanDescription.length > 500) {
      nextErrors.description = "Mô tả không được vượt quá 500 ký tự";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Vui lòng kiểm tra lại thông tin danh mục");
      return;
    }

    setErrors({});

    onSubmit(
      isCategory
        ? {
            categoryName: cleanName,
            slug: cleanSlug,
            description: cleanDescription,
          }
        : {
            skillName: cleanName,
            slug: cleanSlug,
            description: cleanDescription || undefined,
          },
    );
  };

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100vh-2rem)] !w-[min(560px,calc(100vw-2rem))] !max-w-none overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle>
            {item ? "Chỉnh sửa" : "Tạo"} {isCategory ? "Danh mục" : "Kỹ năng"}
          </DialogTitle>
        </DialogHeader>

        <form className="mt-1 space-y-5" onSubmit={handleSubmit}>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">Tên</span>
            <Input
              value={name}
              maxLength={100}
              aria-invalid={Boolean(errors.name)}
              disabled={isPending}
              className="h-10"
              onChange={(event) => {
                setName(event.target.value);
                setErrors((current) => ({ ...current, name: undefined }));
              }}
            />
            {errors.name ? (
              <span className="text-sm text-destructive">{errors.name}</span>
            ) : null}
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">Slug</span>
            <Input
              value={slug}
              maxLength={120}
              aria-invalid={Boolean(errors.slug)}
              disabled={isPending}
              placeholder={slugify(name) || "slug"}
              className="h-10"
              onChange={(event) => {
                setSlug(event.target.value);
                setErrors((current) => ({ ...current, slug: undefined }));
              }}
            />
            <span className="text-xs text-muted-foreground">
              Để trống để tự tạo từ tên.
            </span>
            {errors.slug ? (
              <span className="text-sm text-destructive">{errors.slug}</span>
            ) : null}
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">Mô tả</span>
            <Textarea
              rows={4}
              value={description}
              maxLength={500}
              aria-invalid={Boolean(errors.description)}
              disabled={isPending}
              className="min-h-28 resize-y"
              onChange={(event) => {
                setDescription(event.target.value);
                setErrors((current) => ({
                  ...current,
                  description: undefined,
                }));
              }}
            />
            {errors.description ? (
              <span className="text-sm text-destructive">
                {errors.description}
              </span>
            ) : null}
          </label>

          <DialogFooter className="border-t pt-5">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              Hủy
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Spinner /> : <Tag className="size-4" />}
              Lưu
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default TaxonomyFormDialog;

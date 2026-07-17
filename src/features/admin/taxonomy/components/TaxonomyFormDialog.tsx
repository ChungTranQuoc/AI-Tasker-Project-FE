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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanDescription = description.trim();
    const cleanSlug = slugify(slug || cleanName);

    if (!cleanName) {
      toast.error(`${isCategory ? "Category" : "Skill"} name is required`);
      return;
    }

    if (!cleanSlug) {
      toast.error("Slug is required");
      return;
    }

    if (isCategory && !cleanDescription) {
      toast.error("Category description is required");
      return;
    }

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
      <DialogContent className="!w-[min(720px,calc(100vw-2rem))] !max-w-none">
        <DialogHeader>
          <DialogTitle>
            {item ? "Edit" : "Create"} {isCategory ? "Category" : "Skill"}
          </DialogTitle>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="space-y-2">
            <span className="text-sm font-semibold">Name</span>
            <Input
              value={name}
              disabled={isPending}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold">Slug</span>
            <Input
              value={slug}
              disabled={isPending}
              placeholder={slugify(name) || "slug"}
              onChange={(event) => setSlug(event.target.value)}
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold">Description</span>
            <Textarea
              rows={4}
              value={description}
              disabled={isPending}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Spinner /> : <Tag className="size-4" />}
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default TaxonomyFormDialog;

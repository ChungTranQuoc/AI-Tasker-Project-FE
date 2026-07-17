import type { Category } from "@/features/taxonomy/types/category.type";
import type { Skill } from "@/features/taxonomy/types/skill.type";

export type TaxonomyTab = "CATEGORY" | "SKILL";

export type TaxonomyTarget =
  | { type: "CATEGORY"; item?: Category }
  | { type: "SKILL"; item?: Skill };

export type TaxonomyRow = {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  raw: Category | Skill;
};

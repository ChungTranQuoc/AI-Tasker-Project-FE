import { createCategory } from "@/features/taxonomy/api/createCategory";
import { deleteCategory } from "@/features/taxonomy/api/deleteCategory";
import { getCategories } from "@/features/taxonomy/api/getCategories";
import { updateCategory } from "@/features/taxonomy/api/updateCategory";
import type { CategoryPayload } from "@/features/taxonomy/types/categoryPayload.type";

export type { CategoryPayload };

export const categoryApi = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
